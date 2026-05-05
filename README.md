# Loja de Informática — Frontend + Backend

Projeto de integração entre frontend e backend para gerenciamento de produtos de uma loja de informática. O frontend foi desenvolvido em HTML, CSS e JavaScript puro, consumindo uma API REST já existente construída com Node.js, TypeScript e MySQL.

---

## Tecnologias

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla)

### Backend
- Node.js + TypeScript
- Express.js v5
- MySQL (mysql2/promise)
- Multer (upload de imagens)
- CORS / dotenv

---

## Estrutura do Projeto

```
atividade 1404/
├── frontend/
│   ├── index.html       # Interface principal
│   ├── script.js        # Lógica de consumo da API
│   └── style.css        # Estilização
└── backend/
    ├── src/
    │   ├── config/      # Variáveis de ambiente e configurações
    │   ├── models/      # Modelos de domínio com validação
    │   ├── repository/  # Acesso ao banco de dados
    │   ├── services/    # Regras de negócio
    │   ├── controllers/ # Handlers HTTP
    │   ├── routes/      # Definição de rotas
    │   ├── middlewares/ # Upload de imagens
    │   └── server.ts    # Ponto de entrada
    ├── uploads/Images/  # Imagens de produtos
    ├── doc/
    │   ├── db.sql                    # Schema do banco de dados
    │   └── Insomnia_2026-03-18.yaml  # Coleção de testes da API
    ├── .env
    └── package.json
```

---

## Endpoints da API

### Categorias

| Método | Rota                   | Descrição                 |
|--------|------------------------|---------------------------|
| GET    | `/categorias`          | Lista todas as categorias |
| GET    | `/categorias?id={id}`  | Busca categoria por ID    |
| POST   | `/categorias`          | Cria nova categoria       |
| PUT    | `/categorias/:id`      | Atualiza categoria por ID |
| DELETE | `/categorias/:id`      | Remove categoria por ID   |

### Produtos

| Método | Rota                 | Descrição                |
|--------|----------------------|--------------------------|
| GET    | `/produtos`          | Lista todos os produtos  |
| GET    | `/produtos?id={id}`  | Busca produto por ID     |
| POST   | `/produtos`          | Cria novo produto        |
| PUT    | `/produtos?id={id}`  | Atualiza produto por ID  |
| DELETE | `/produtos?id={id}`  | Remove produto por ID    |

---

## Banco de Dados

**MySQL** — banco `loja_frontend`

```sql
CREATE TABLE Categorias (
    id_categoria INT PRIMARY KEY AUTO_INCREMENT,
    descricao    VARCHAR(100) NOT NULL
);

CREATE TABLE Produtos (
    id_produto     INT PRIMARY KEY AUTO_INCREMENT,
    nome           VARCHAR(100) NOT NULL,
    valorProduto   DECIMAL(10,2),
    id_categoriaFK INT,
    FOREIGN KEY (id_categoriaFK) REFERENCES Categorias(id_categoria) ON DELETE CASCADE
);
```

O schema completo está em [backend/doc/db.sql](backend/doc/db.sql).

---

## Como executar

### Pré-requisitos
- Node.js 18+
- MySQL 8+

### 1. Banco de dados

Crie o banco e importe o schema:

```bash
mysql -u root -p -e "CREATE DATABASE loja_frontend;"
mysql -u root -p loja_frontend < backend/doc/db.sql
```

### 2. Backend

```bash
cd backend
npm install
```

Configure o arquivo `.env`:

```env
SERVER_PORT=8000
DB_PORT=3306
DB_HOST=localhost
DB_DATABASE=loja_frontend
DB_USER=root
DB_PASS=1234
```

Inicie o servidor:

```bash
npm start
```

O servidor ficará disponível em `http://localhost:8000`.

### 3. Frontend

Abra `frontend/index.html` com o **Live Server** do VS Code (porta `5500`).

A interface estará disponível em `http://localhost:5500`.

---

## Funcionalidades do Frontend

- Listagem de produtos em tabela dinâmica
- Cadastro de novos produtos com seleção de categoria
- Edição de produtos via modal
- Exclusão de produtos
- Notificações de feedback (toast) para cada operação
- Carregamento dinâmico de categorias no formulário

---

## Arquitetura do Backend

O backend segue uma arquitetura em camadas com separação de responsabilidades:

```
HTTP Request → Routes → Controllers → Services → Repositories → MySQL
```

| Camada      | Responsabilidade                              |
|-------------|-----------------------------------------------|
| Routes      | Mapeamento de rotas e verbos HTTP             |
| Controllers | Tratamento das requisições e respostas        |
| Services    | Regras de negócio                             |
| Repositories| Queries SQL parametrizadas ao banco de dados  |
| Models      | Validação e encapsulamento dos dados          |
