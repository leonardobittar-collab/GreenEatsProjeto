import os
import logging
from flask import Flask, jsonify, request, render_template
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy.orm import DeclarativeBase
from werkzeug.middleware.proxy_fix import ProxyFix

logging.basicConfig(level=logging.DEBUG)


class Base(DeclarativeBase):
    pass


db = SQLAlchemy(model_class=Base)

app = Flask(__name__)
app.secret_key = os.environ.get("SESSION_SECRET")
app.wsgi_app = ProxyFix(app.wsgi_app, x_proto=1, x_host=1)

app.config["SQLALCHEMY_DATABASE_URI"] = os.environ.get("DATABASE_URL")
app.config["SQLALCHEMY_ENGINE_OPTIONS"] = {
    "pool_recycle": 300,
    "pool_pre_ping": True,
}

db.init_app(app)

CATEGORIAS_VALIDAS = ['Fruta', 'Legume', 'Verdura']


def obter_dados_json():
    """Obtém e valida que o JSON é um dicionário válido."""
    try:
        dados = request.get_json(force=True, silent=True)
        if dados is None:
            return None, ['Dados inválidos ou vazios']
        if not isinstance(dados, dict):
            return None, ['O corpo da requisição deve ser um objeto JSON válido']
        return dados, None
    except Exception:
        return None, ['Erro ao processar dados']


def validar_produto(dados):
    erros = []
    
    titulo = dados.get('titulo', '')
    if not titulo or len(titulo) < 5:
        erros.append('O título deve ter no mínimo 5 caracteres')
    
    preco = dados.get('preco')
    try:
        preco_float = float(preco) if preco else 0
        if preco_float <= 0:
            erros.append('O preço deve ser maior que zero')
    except (ValueError, TypeError):
        erros.append('O preço deve ser um número válido')
    
    categoria = dados.get('categoria', '')
    if categoria not in CATEGORIAS_VALIDAS:
        erros.append(f'A categoria deve ser uma das seguintes: {", ".join(CATEGORIAS_VALIDAS)}')
    
    return erros


with app.app_context():
    import models
    db.create_all()


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/cadastro')
def cadastro():
    return render_template('cadastro.html')


@app.route('/editar/<int:id>')
def editar(id):
    return render_template('cadastro.html', editing=True, produto_id=id)


@app.route('/validar-produto', methods=['POST'])
def validar_produto_endpoint():
    dados, erros_json = obter_dados_json()
    if erros_json:
        return jsonify({'valido': False, 'erros': erros_json})
    
    erros = validar_produto(dados)
    
    if erros:
        return jsonify({'valido': False, 'erros': erros})
    
    return jsonify({'valido': True})


@app.route('/produtos', methods=['GET'])
def listar_produtos():
    from models import Produto
    produtos = Produto.query.all()
    return jsonify([p.to_dict() for p in produtos])


@app.route('/produtos/<int:id>', methods=['GET'])
def obter_produto(id):
    from models import Produto
    produto = db.session.get(Produto, id)
    if produto:
        return jsonify(produto.to_dict())
    return jsonify({'erro': 'Produto não encontrado'}), 404


@app.route('/produtos', methods=['POST'])
def criar_produto():
    from models import Produto
    
    dados, erros_json = obter_dados_json()
    if erros_json:
        return jsonify({'erro': 'Dados inválidos', 'erros': erros_json}), 400
    
    erros = validar_produto(dados)
    if erros:
        return jsonify({'erro': 'Dados inválidos', 'erros': erros}), 400
    
    novo_produto = Produto(
        titulo=dados['titulo'],
        descricao=dados.get('descricao', ''),
        categoria=dados['categoria'],
        preco=float(dados['preco'])
    )
    
    db.session.add(novo_produto)
    db.session.commit()
    
    return jsonify(novo_produto.to_dict()), 201


@app.route('/produtos/<int:id>', methods=['PUT'])
def atualizar_produto(id):
    from models import Produto
    
    dados, erros_json = obter_dados_json()
    if erros_json:
        return jsonify({'erro': 'Dados inválidos', 'erros': erros_json}), 400
    
    erros = validar_produto(dados)
    if erros:
        return jsonify({'erro': 'Dados inválidos', 'erros': erros}), 400
    
    produto = db.session.get(Produto, id)
    if not produto:
        return jsonify({'erro': 'Produto não encontrado'}), 404
    
    produto.titulo = dados['titulo']
    produto.descricao = dados.get('descricao', '')
    produto.categoria = dados['categoria']
    produto.preco = float(dados['preco'])
    
    db.session.commit()
    
    return jsonify(produto.to_dict())


@app.route('/produtos/<int:id>', methods=['DELETE'])
def deletar_produto(id):
    from models import Produto
    
    produto = db.session.get(Produto, id)
    if not produto:
        return jsonify({'erro': 'Produto não encontrado'}), 404
    
    db.session.delete(produto)
    db.session.commit()
    
    return jsonify({'mensagem': 'Produto removido com sucesso'})
