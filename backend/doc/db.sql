CREATE DATABASE loja_frontend;

USE loja_frontend;

CREATE TABLE IF NOT EXISTS Categorias (
	id_categoria INT PRIMARY KEY AUTO_INCREMENT,
    descricao VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS Produtos (
	id_produto INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    valorProduto DECIMAL (10,2),
    id_categoriaFK INT,
    FOREIGN KEY (id_categoriaFK) REFERENCES Categorias (id_categoria)
    ON DELETE CASCADE
);