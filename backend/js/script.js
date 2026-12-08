const API_URL = 'http://localhost:3000';
const listarProdutos = document.getElementById('produtos-container');
const mensagemVazia = document.getElementById('mensagemVazia');

function formatarPreco(preco) {
    return Number(preco).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

function criarCard(produto) {
    const card = document.createElement('article');
    card.classList.add('produto-card');

    const imagem = document.createElement('img');
    imagem.src = produto.imagem_url;
    imagem.alt = produto.nome;

    const info = document.createElement('div');

    const nome = document.createElement('h3');
    nome.textContent = produto.nome;

    const categoria = document.createElement('p');
    categoria.textContent = produto.categoria;

    const descricao = document.createElement('p');
    descricao.textContent = produto.descricao;

    const preco = document.createElement('p');
    preco.classList.add('preco');
    preco.textContent = formatarPreco(produto.preco);

    const estoque = document.createElement('p');
    estoque.textContent = `Estoque: ${produto.quantidade} unidade(s)`;

    info.appendChild(nome);
    info.appendChild(categoria);
    info.appendChild(descricao);
    info.appendChild(preco);
    info.appendChild(estoque);

    card.appendChild(imagem);
    if (produto.destaque) {
        const destaque = document.createElement('span');
        destaque.classList.add('destaque');
        destaque.textContent = 'Destaque';
        card.appendChild(destaque);
    }
    card.appendChild(info);
    return card;
}

async function carregarProdutos() {
    if (!listarProdutos) {
        console.error('Elemento #produtos-container não encontrado.');
        return;
    }

    listarProdutos.innerHTML = '';
    if (mensagemVazia) {
        mensagemVazia.textContent = 'Carregando produtos...';
    }

    try {
        const resposta = await fetch(`${API_URL}/listar`);
        if (!resposta.ok) {
            throw new Error('Erro ao consultar a API.');
        }

        const produtos = await resposta.json();
        if (produtos.length === 0) {
            if (mensagemVazia) {
                mensagemVazia.textContent = 'Nenhum produto cadastrado.';
            }
            return;
        }

        if (mensagemVazia) {
            mensagemVazia.textContent = '';
        }

        produtos.forEach((produto) => {
            const card = criarCard(produto);
            listarProdutos.appendChild(card);
        });
    } catch (erro) {
        console.error('Erro:', erro);
        if (mensagemVazia) {
            mensagemVazia.textContent =
                'Não foi possível carregar os produtos. Verifique se o servidor está funcionando.';
        }
    }
}

carregarProdutos();