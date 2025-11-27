# GreenEats - Sistema de Gestão de Produtos

## Visão Geral
Sistema de gestão de produtos orgânicos para a startup GreenEats, permitindo cadastro, validação, listagem, edição e remoção de produtos.

## Estrutura do Projeto

```
├── main.py              # Ponto de entrada da aplicação
├── app.py               # Configuração Flask, SQLAlchemy e rotas da API
├── models.py            # Modelo de dados Produto
├── templates/
│   ├── index.html       # Página de listagem de produtos
│   └── cadastro.html    # Página de cadastro/edição de produtos
├── static/
│   ├── styles.css       # Estilos CSS
│   └── script.js        # JavaScript para integração com API
├── design_guidelines.md # Diretrizes de design
└── replit.md            # Este arquivo
```

## API REST

### Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/` | Página inicial (listagem) |
| GET | `/cadastro` | Página de cadastro |
| GET | `/editar/<id>` | Página de edição |
| POST | `/validar-produto` | Validação de dados |
| GET | `/produtos` | Lista todos os produtos |
| GET | `/produtos/<id>` | Obtém um produto |
| POST | `/produtos` | Cria novo produto |
| PUT | `/produtos/<id>` | Atualiza produto |
| DELETE | `/produtos/<id>` | Remove produto |

### Modelo de Produto

```json
{
  "id": 1,
  "titulo": "string (min 5 chars)",
  "descricao": "string (opcional)",
  "categoria": "Fruta | Legume | Verdura",
  "preco": "float (> 0)"
}
```

### Validação

A rota `/validar-produto` verifica:
- Título com mínimo de 5 caracteres
- Preço maior que zero
- Categoria válida: Fruta, Legume ou Verdura

## Tecnologias

- **Backend**: Python/Flask
- **Banco de Dados**: PostgreSQL com SQLAlchemy
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Servidor**: Gunicorn

## Como Executar

A aplicação inicia automaticamente com o comando:
```bash
gunicorn --bind 0.0.0.0:5000 --reuse-port --reload main:app
```

## Design

- Cores: Verde primário (#6CC070), branco, cinza suave
- Tipografia: Inter (Google Fonts)
- Layout: Responsivo, mobile-first
- Estilo: Moderno, minimalista, clean

## Banco de Dados

A aplicação usa PostgreSQL para persistência dos dados. As tabelas são criadas automaticamente através do SQLAlchemy.

## Data de Criação
27 de novembro de 2025
