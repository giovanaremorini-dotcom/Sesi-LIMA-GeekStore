const API_URL = 'http://localhost:3000';
const listaProdutos = document.getElementById('listaProdutos');
const modalCadastro = document.getElementById('modalCadastro');
const formProduto = document.getElementById('formProduto');
const btnCadastrar = document.getElementById('btnCadastrar');
const btnCancelar = document.getElementById('btnCancelar');
const pesquisarProduto = document.getElementById('pesquisarProduto');
const tituloModal = document.getElementById('tituloModal');
let idEdicao = null;
let produtos = [];
async function carregarProdutos() {
    try {
        const resposta = await fetch(`${API_URL}/listar`);
        if (!resposta.ok) {
            throw new Error('Não foi possível carregar os produtos.');
        }
        produtos = await resposta.json();
        mostrarProdutos(produtos);
    } catch (erro) {
        console.log(erro);
        listaProdutos.innerHTML = `<tr>
                <td colspan="7">Erro ao carregar os produtos.</td>
            </tr>`;
    }
}
function mostrarProdutos(lista) {
    listaProdutos.innerHTML = '';
    if (lista.length === 0) {
        listaProdutos.innerHTML = `
            <tr>
                <td colspan="7">Nenhum produto encontrado.</td>
            </tr>`;
        return;
    }
    lista.forEach((produto) => {
        const linha = document.createElement('tr');
        linha.innerHTML = `
            <td>${produto.id}</td>
            <td>${produto.nome}</td>
            <td>${produto.categoria}</td>
            <td>${produto.marca}</td>
            <td>R$ ${Number(produto.preco).toFixed(2).replace('.', ',')}</td>
            <td>${produto.quantidade}</td>
            <td>
                <button type="button" class="editar" data-id="${produto.id}">
                    Editar
                </button>
                <button type="button" class="excluir" data-id="${produto.id}">
                    Excluir
                </button>
            </td>
        `;
        listaProdutos.appendChild(linha);
    });
}
btnCadastrar.addEventListener('click', () => {
    idEdicao = null;
    formProduto.reset();
    tituloModal.textContent = 'Novo produto';
    modalCadastro.showModal();
});
btnCancelar.addEventListener('click', () => {
    modalCadastro.close();
    formProduto.reset();
    idEdicao = null;
});
formProduto.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const condicaoSelecionada = document.querySelector(
        'input[name="condicao"]:checked'
    );
    if (!condicaoSelecionada) {
        alert('Selecione a condição do produto.');
        return;
    }
    const produto = {
        nome: document.getElementById('nome').value,
        categoria: document.getElementById('categoria').value,
        descricao: document.getElementById('descricao').value.trim(),
        marca: document.getElementById('marca').value,
        preco: Number(document.getElementById('preco').value),
        quantidade: Number(document.getElementById('quantidade').value),
        imagem_url: document.getElementById('imagem').value,
        data_lancamento: document.getElementById('dataLancamento').value || null,
        condicao: condicaoSelecionada.value,
        destaque: document.getElementById('destaque').checked
    };
    try {
        let resposta;
        if (idEdicao === null) {
            resposta = await fetch(`${API_URL}/cadastrar`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(produto)
            });
        } else {
            resposta = await fetch(`${API_URL}/atualizar/${idEdicao}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(produto)
            });
        }
        const resultado = await resposta.json();
        if (!resposta.ok) {
            throw new Error(resultado.mensagem || 'Não foi possível salvar o produto.');
        }
        alert(resultado.mensagem);
        modalCadastro.close();
        formProduto.reset();
        idEdicao = null;
        carregarProdutos();
    } catch (erro) {
        console.log(erro);
        alert(erro.message);
    }
});
listaProdutos.addEventListener('click', (evento) => {
    const id = evento.target.dataset.id;
    if (!id) {
        return;
    }
    if (evento.target.classList.contains('editar')) {
        editarProduto(id);
    }
    if (evento.target.classList.contains('excluir')) {
        excluirProduto(id);
    }
});
function editarProduto(id) {
    const produto = produtos.find((item) => item.id == id);
    if (!produto) {
        alert('Produto não encontrado.');
        return;
    }
    idEdicao = id;
    tituloModal.textContent = 'Editar produto';
    document.getElementById('nome').value = produto.nome;
    document.getElementById('categoria').value = produto.categoria;
    document.getElementById('descricao').value = produto.descricao;
    document.getElementById('marca').value = produto.marca;
    document.getElementById('preco').value = produto.preco;
    document.getElementById('quantidade').value = produto.quantidade;
    document.getElementById('imagem').value = produto.imagem_url;
    document.getElementById('dataLancamento').value =
        produto.data_lancamento ? String(produto.data_lancamento).substring(0, 10) : '';
    document.querySelectorAll('input[name="condicao"]').forEach((radio) => {
        radio.checked = radio.value === produto.condicao;
    });
    document.getElementById('destaque').checked = Boolean(produto.destaque);
    modalCadastro.showModal();
}
async function excluirProduto(id) {
    const confirmar = confirm('Tem certeza que deseja excluir este produto?');
    if (!confirmar) {
        return;
    }
    try {
        const resposta = await fetch(`${API_URL}/deletar/${id}`, {
            method: 'DELETE'
        });
        const resultado = await resposta.json();
        if (!resposta.ok) {
            throw new Error(resultado.mensagem || 'Não foi possível excluir o produto.');
        }
        alert(resultado.mensagem);
        carregarProdutos();
    } catch (erro) {
        console.log(erro);
        alert(erro.message);
    }
}
pesquisarProduto.addEventListener('input', () => {
    const pesquisa = pesquisarProduto.value.toLowerCase();

    const resultado = produtos.filter((produto) => {
        return produto.nome.toLowerCase().includes(pesquisa);
    });
    mostrarProdutos(resultado);
});
carregarProdutos();