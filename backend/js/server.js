const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const app = express();
app.use(cors());
app.use(express.json());
const conexao = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'db_geekstore'
});
conexao.getConnection((erro, con) => {
    if (erro) {
        console.log('Erro ao conectar com o MySQL:', erro);
        return;
    }
    console.log('MySQL conectado com sucesso!');
    con.release();
});
app.get('/listar', (req, res) => {
    const sql = 'SELECT * FROM produtos ORDER BY id DESC';
    conexao.query(sql, (erro, resultados) => {
        if (erro) {
            console.log(erro);
            return res.status(500).json({ mensagem: 'Erro ao listar produtos.' });
        }
        res.json(resultados);
    });
});
app.post('/cadastrar', (req, res) => {
    const {
        nome,
        categoria,
        descricao,
        marca,
        preco,
        quantidade,
        imagem_url,
        data_lancamento,
        condicao,
        destaque
    } = req.body;
    const sql = `
        INSERT INTO produtos
        (nome, categoria, descricao, marca, preco, quantidade,
        imagem_url, data_lancamento, condicao, destaque)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const valores = [
        nome,
        categoria,
        descricao,
        marca,
        preco,
        quantidade,
        imagem_url,
        data_lancamento || null,
        condicao,
        destaque ? 1 : 0
    ];
    conexao.query(sql, valores, (erro, resultado) => {
        if (erro) {
            console.log(erro);
            return res.status(500).json({ mensagem: 'Erro ao cadastrar produto.' });
        }
        res.status(201).json({
            mensagem: 'Produto cadastrado com sucesso!',
            id: resultado.insertId
        });
    });
});
app.put('/atualizar/:id', (req, res) => {
    const id = req.params.id;
    const {
        nome,
        categoria,
        descricao,
        marca,
        preco,
        quantidade,
        imagem_url,
        data_lancamento,
        condicao,
        destaque
    } = req.body;
    const sql = `
        UPDATE produtos SET
        nome = ?,
        categoria = ?,
        descricao = ?,
        marca = ?,
        preco = ?,
        quantidade = ?,
        imagem_url = ?,
        data_lancamento = ?,
        condicao = ?,
        destaque = ?
        WHERE id = ?
    `;
    const valores = [
        nome,
        categoria,
        descricao,
        marca,
        preco,
        quantidade,
        imagem_url,
        data_lancamento || null,
        condicao,
        destaque ? 1 : 0,
        id
    ];
    conexao.query(sql, valores, (erro, resultado) => {
        if (erro) {
            console.log(erro);
            return res.status(500).json({ mensagem: 'Erro ao atualizar produto.' });
        }
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensagem: 'Produto não encontrado.' });
        }
        res.json({ mensagem: 'Produto atualizado com sucesso!' });
    });
});
app.delete('/deletar/:id', (req, res) => {
    const id = req.params.id;
    const sql = 'DELETE FROM produtos WHERE id = ?';
    conexao.query(sql, [id], (erro, resultado) => {
        if (erro) {
            console.log(erro);
            return res.status(500).json({ mensagem: 'Erro ao excluir produto.' });
        }
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensagem: 'Produto não encontrado.' });
        }
        res.json({ mensagem: 'Produto excluído com sucesso!' });
    });
});
app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});