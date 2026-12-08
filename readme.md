
# GeekStore

## 1. Sobre o projeto

A GeekStore é uma aplicação web desenvolvida como atividade final do curso Técnico em Desenvolvimento de Sistemas, na unidade curricular Linguagem de Marcação (LIMA).

O projeto simula uma loja virtual de produtos do universo geek, permitindo a visualização de produtos e o gerenciamento de seu catálogo por meio de um painel administrativo.

## 2. Funcionalidades

### Página inicial
- Apresentação da loja.
- Navegação entre as seções.
- Exibição de categorias.
- Listagem dinâmica de produtos cadastrados.
- Identificação de produtos em destaque.
- Exibição de preços e estoque.

### Painel administrativo
- Listagem de produtos.
- Pesquisa por nome.
- Cadastro de novos produtos.
- Edição de produtos existentes.
- Exclusão de produtos com confirmação.
- Validação dos campos do formulário.

## 3. Tecnologias utilizadas

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express
- Cors
- MySQL2
- Dotenv

### Banco de dados
- MySQL

## 4. Estrutura do projeto

```text
GeekStore/
├── frontend/
│   ├── css/
│   │   ├── style.css
│   │   └── admin.css
│   ├── js/
│   │   ├── script.js
│   │   └── admin.js
│   ├── img/
│   ├── index.html
│   └── admin.html
│
├── backend/
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   ├── schema.sql
│   └── server.js
│
├── documentacao/
├── .gitignore
└── README.md
```

## 5. Configuração do banco de dados

1. Abra o MySQL Workbench.
2. Execute o arquivo `backend/schema.sql`.
3. O script criará o banco `db_geekstore`, a tabela `produtos` e os registros iniciais.

## 6. Configuração do backend

Abra o terminal na pasta `backend` e instale as dependências:

```bash
npm install
```

Crie o arquivo `.env` na pasta `backend`, utilizando os seguintes parâmetros:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha_mysql
DB_NAME=db_geekstore
DB_PORT=3306
```

Substitua `sua_senha_mysql` pela senha configurada no MySQL.

Para iniciar o servidor:

```bash
npm run dev
```

O backend será executado em:

```text
http://localhost:3000
```

## 7. Rotas da API

| Método | Rota | Função |
|---|---|---|
| GET | /listar | Listar produtos |
| POST | /cadastrar | Cadastrar produto |
| PUT | /atualizar/:id | Atualizar produto |
| DELETE | /deletar/:id | Excluir produto |

## 8. Executar o frontend

Com o backend em funcionamento:

1. Abra a pasta `frontend` no VS Code.
2. Abra o arquivo `index.html` utilizando o Live Server.
3. Para acessar o painel administrativo, utilize o link disponível no menu da página inicial.

## 9. Banco de dados

O banco de dados utilizado é o `db_geekstore`, contendo a tabela `produtos`.

Os registros são armazenados no MySQL, permitindo que as alterações realizadas no painel administrativo permaneçam salvas.

## 10. Autoria

Projeto desenvolvido como atividade acadêmica do curso Técnico em Desenvolvimento de Sistemas.
# Sesi-LIMA-GeekStore
