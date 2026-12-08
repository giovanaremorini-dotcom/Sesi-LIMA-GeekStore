# 🛒 GeekStore

### Atividade Final — Desenvolvimento de Sistemas | SENAI

---

## 📌 Contextualização

A **GeekStore** é uma loja virtual desenvolvida para a apresentação e o gerenciamento de produtos do universo geek.

O sistema permite que os usuários visualizem um catálogo de produtos na página inicial, enquanto o administrador pode realizar o gerenciamento dos itens por meio de um painel administrativo.

A aplicação possui integração com um banco de dados relacional, permitindo realizar operações de cadastro, consulta, edição e exclusão de produtos (CRUD).

## ⚙️ Funcionalidades

### 🏠 Página inicial
- Exibição dos produtos cadastrados no banco de dados.
- Apresentação das informações e imagens dos produtos.
- Identificação dos produtos em destaque.

### 🔧 Painel administrativo
- Cadastro de novos produtos.
- Consulta e visualização dos produtos cadastrados.
- Pesquisa de produtos pelo nome.
- Edição das informações dos produtos.
- Exclusão de produtos cadastrados.
- Identificação de produtos em destaque.

## 🎨 Wireframes

Representação visual da estrutura e organização das páginas do sistema.

### Página inicial e painel administrativo
![Wireframes da GeekStore](WireframeGeek.png/WireframeGeek.png)

## 🗄️ Banco de dados

O projeto utiliza o **MySQL** para armazenar as informações dos produtos.

O banco de dados utilizado é `db_geekstore`, contendo a tabela `produtos`, responsável por armazenar os dados cadastrados na aplicação.

Principais informações armazenadas:

- ID do produto;
- Nome;
- Categoria;
- Descrição;
- Marca;
- Preço;
- Quantidade em estoque;
- URL da imagem;
- Data de lançamento;
- Condição do produto;
- Identificação de destaque;
- Data de cadastro.

O script de criação do banco de dados e da tabela está disponível no arquivo `backend/schema.sql`.

## 💻 Como testar

**1. Banco de dados**

Abra o MySQL Workbench, execute o arquivo `backend/schema.sql` e verifique se o banco de dados `db_geekstore` foi criado corretamente.

**2. Configuração do backend**

Verifique as informações de conexão com o MySQL no arquivo `backend/server.js`, ajustando usuário e senha conforme a configuração do seu banco de dados.

**3. Instalação das dependências**

No terminal do VS Code, acesse a pasta `backend` e execute:

```bash
npm install
```

**4. Inicialização do servidor**

Ainda na pasta `backend`, execute:

```bash
npm run dev
```

**5. Acesso à aplicação**

Abra o arquivo `frontend/html/index.html` para visualizar a loja e o arquivo `frontend/html/admin.html` para acessar o painel administrativo.

**6. Testes**

No painel administrativo, experimente cadastrar, pesquisar, editar e excluir produtos. Verifique também se as alterações permanecem salvas após atualizar a página.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| HTML5 | Estrutura das páginas |
| CSS3 | Estilização e responsividade |
| JavaScript | Funcionalidades e interatividade |
| Node.js | Ambiente de execução do backend |
| Express | Criação das rotas da aplicação |
| MySQL | Banco de dados relacional |
| MySQL2 | Integração com o banco de dados |
| Cors | Comunicação entre frontend e backend |

## 📁 Estrutura do projeto

```text
GeekStore/
│
├── frontend/
│   ├── css/
│   │   ├── admin.css
│   │   └── style.css
│   │
│   ├── html/
│   │   ├── admin.html
│   │   └── index.html
│   │
│   ├── img/
│   │   ├── logo.png
│   │   └── banner.png
│   │
│   └── js/
│       └── admin.js
│
└── backend/
    ├── js/
    │   └── script.js
    │
    ├── server.js
    ├── schema.sql
    ├── package.json
    └── package-lock.json
```

---

Projeto acadêmico desenvolvido para a atividade final do curso de **Desenvolvimento de Sistemas — SENAI**.

**GeekStore** 🛒
