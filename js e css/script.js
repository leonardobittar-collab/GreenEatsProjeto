function formatarPreco(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
}

function getCategoriaClass(categoria) {
    const classes = {
        'Fruta': 'categoria-fruta',
        'Legume': 'categoria-legume',
        'Verdura': 'categoria-verdura'
    };
    return classes[categoria] || '';
}

async function carregarProdutos() {
    const loading = document.getElementById('loading');
    const emptyState = document.getElementById('empty-state');
    const tableContainer = document.getElementById('table-container');
    const mobileCards = document.getElementById('mobile-cards');
    const tbody = document.getElementById('produtos-tbody');

    loading.style.display = 'flex';
    emptyState.style.display = 'none';
    tableContainer.style.display = 'none';
    mobileCards.style.display = 'none';

    try {
        const response = await fetch('/produtos');
        const produtos = await response.json();

        loading.style.display = 'none';

        if (produtos.length === 0) {
            emptyState.style.display = 'flex';
            return;
        }

        tbody.innerHTML = '';
        mobileCards.innerHTML = '';

        produtos.forEach(produto => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>#${produto.id}</td>
                <td>${escapeHtml(produto.titulo)}</td>
                <td>${escapeHtml(produto.descricao || '-')}</td>
                <td>
                    <span class="categoria-badge ${getCategoriaClass(produto.categoria)}">
                        ${escapeHtml(produto.categoria)}
                    </span>
                </td>
                <td class="preco">${formatarPreco(produto.preco)}</td>
                <td>
                    <div class="action-btns">
                        <button class="btn btn-edit" onclick="editarProduto(${produto.id})">
                            Editar
                        </button>
                        <button class="btn btn-delete" onclick="confirmarExclusao(${produto.id}, '${escapeHtml(produto.titulo)}')">
                            Excluir
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);

            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-card-header">
                    <div>
                        <div class="product-card-title">${escapeHtml(produto.titulo)}</div>
                        <div class="product-card-id">#${produto.id}</div>
                    </div>
                    <span class="categoria-badge ${getCategoriaClass(produto.categoria)}">
                        ${escapeHtml(produto.categoria)}
                    </span>
                </div>
                <div class="product-card-desc">${escapeHtml(produto.descricao || 'Sem descrição')}</div>
                <div class="product-card-footer">
                    <span class="preco">${formatarPreco(produto.preco)}</span>
                    <div class="action-btns">
                        <button class="btn btn-edit" onclick="editarProduto(${produto.id})">Editar</button>
                        <button class="btn btn-delete" onclick="confirmarExclusao(${produto.id}, '${escapeHtml(produto.titulo)}')">Excluir</button>
                    </div>
                </div>
            `;
            mobileCards.appendChild(card);
        });

        tableContainer.style.display = 'block';
        mobileCards.style.display = 'block';

    } catch (error) {
        console.error('Erro ao carregar produtos:', error);
        loading.style.display = 'none';
        emptyState.style.display = 'flex';
        emptyState.querySelector('p').textContent = 'Erro ao carregar produtos. Tente novamente.';
    }
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function editarProduto(id) {
    window.location.href = `/editar/${id}`;
}

async function carregarProdutoParaEdicao(id) {
    try {
        const response = await fetch(`/produtos/${id}`);
        
        if (!response.ok) {
            alert('Produto não encontrado');
            window.location.href = '/';
            return;
        }

        const produto = await response.json();

        document.getElementById('form-title').textContent = 'Editar Produto';
        document.getElementById('btn-text').textContent = 'Salvar Alterações';
        document.getElementById('produto-id').value = produto.id;
        document.getElementById('titulo').value = produto.titulo;
        document.getElementById('descricao').value = produto.descricao || '';
        document.getElementById('categoria').value = produto.categoria;
        document.getElementById('preco').value = produto.preco;

    } catch (error) {
        console.error('Erro ao carregar produto:', error);
        alert('Erro ao carregar produto para edição');
        window.location.href = '/';
    }
}

function confirmarExclusao(id, titulo) {
    if (confirm(`Tem certeza que deseja excluir o produto "${titulo}"?`)) {
        excluirProduto(id);
    }
}

async function excluirProduto(id) {
    try {
        const response = await fetch(`/produtos/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            carregarProdutos();
        } else {
            alert('Erro ao excluir produto');
        }
    } catch (error) {
        console.error('Erro ao excluir produto:', error);
        alert('Erro ao excluir produto. Tente novamente.');
    }
}

async function handleSubmit(event) {
    event.preventDefault();

    const errorContainer = document.getElementById('error-container');
    const successContainer = document.getElementById('success-container');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = document.getElementById('btn-text');
    const btnLoading = document.getElementById('btn-loading');

    errorContainer.style.display = 'none';
    successContainer.style.display = 'none';

    const produtoId = document.getElementById('produto-id').value;
    const dados = {
        titulo: document.getElementById('titulo').value,
        descricao: document.getElementById('descricao').value,
        categoria: document.getElementById('categoria').value,
        preco: document.getElementById('preco').value
    };

    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline-flex';

    try {
        const validacaoResponse = await fetch('/validar-produto', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        });

        const validacao = await validacaoResponse.json();

        if (!validacao.valido) {
            const errorList = document.getElementById('error-list');
            errorList.innerHTML = '';
            validacao.erros.forEach(erro => {
                const li = document.createElement('li');
                li.textContent = erro;
                errorList.appendChild(li);
            });
            errorContainer.style.display = 'block';
            
            submitBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
            return false;
        }

        let response;
        if (produtoId) {
            response = await fetch(`/produtos/${produtoId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dados)
            });
        } else {
            response = await fetch('/produtos', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dados)
            });
        }

        if (response.ok) {
            const produto = await response.json();
            const mensagem = produtoId 
                ? `Produto "${produto.titulo}" atualizado com sucesso!` 
                : `Produto "${produto.titulo}" cadastrado com sucesso!`;
            
            document.getElementById('success-message').textContent = mensagem;
            successContainer.style.display = 'block';

            if (!produtoId) {
                document.getElementById('produto-form').reset();
            }

            setTimeout(() => {
                window.location.href = '/';
            }, 1500);

        } else {
            const error = await response.json();
            const errorList = document.getElementById('error-list');
            errorList.innerHTML = '';
            if (error.erros) {
                error.erros.forEach(erro => {
                    const li = document.createElement('li');
                    li.textContent = erro;
                    errorList.appendChild(li);
                });
            } else {
                const li = document.createElement('li');
                li.textContent = error.erro || 'Erro ao salvar produto';
                errorList.appendChild(li);
            }
            errorContainer.style.display = 'block';
        }

    } catch (error) {
        console.error('Erro:', error);
        const errorList = document.getElementById('error-list');
        errorList.innerHTML = '<li>Erro de conexão. Tente novamente.</li>';
        errorContainer.style.display = 'block';
    }

    submitBtn.disabled = false;
    btnText.style.display = 'inline';
    btnLoading.style.display = 'none';

    return false;
}
