CREATE DATABASE IF NOT EXISTS db_geekstore;
USE db_geekstore;
CREATE TABLE IF NOT EXISTS produtos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    descricao TEXT NOT NULL,
    marca VARCHAR(100) NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    quantidade INT NOT NULL,
    imagem_url TEXT NOT NULL,
    data_lancamento DATE,
    condicao VARCHAR(10) NOT NULL,
    destaque BOOLEAN DEFAULT FALSE,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO produtos (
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
) VALUES
(
    'Controle Gamer Sem Fio',
    'Games e Consoles',
    'Controle sem fio compatível com computadores e consoles.',
    'HyperX',
    249.90,
    15,
    'https://placehold.co/500x500/1C2031/20C7D9?text=Controle+Gamer',
    '2024-05-15',
    'Novo',
    TRUE
),
(
    'Headset Gamer RGB',
    'Periféricos',
    'Headset com iluminação RGB e microfone integrado.',
    'Logitech',
    189.90,
    20,
    'https://placehold.co/500x500/1C2031/20C7D9?text=Headset',
    '2024-08-20',
    'Novo',
    TRUE
),
(
    'Teclado Mecânico',
    'Periféricos',
    'Teclado mecânico com iluminação e teclas de alta durabilidade.',
    'Redragon',
    299.90,
    12,
    'https://placehold.co/500x500/1C2031/20C7D9?text=Teclado',
    '2024-03-10',
    'Novo',
    FALSE
),
(
    'Mangá Coleção Especial',
    'Mangás e HQs',
    'Volume de coleção em edição especial para fãs de mangás.',
    'Panini',
    49.90,
    30,
    'https://placehold.co/500x500/1C2031/20C7D9?text=Manga',
    '2023-11-05',
    'Novo',
    FALSE
),
(
    'Action Figure Colecionável',
    'Colecionáveis',
    'Figure decorativa para colecionadores do universo geek.',
    'Bandai',
    159.90,
    8,
    'https://placehold.co/500x500/1C2031/20C7D9?text=Action+Figure',
    '2024-01-18',
    'Novo',
    TRUE
);