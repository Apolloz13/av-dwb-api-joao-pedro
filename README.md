# Catálogo de Animes

API REST + frontend em React para cadastrar e gerenciar um catálogo de animes.
Projeto da disciplina de Desenvolvimento Web (DWB), 3º e 4º bimestres.

## Tecnologias

- **Backend:** Node.js, Express 5, Prisma 7, MySQL/MariaDB, bcrypt, JWT, multer, Swagger
- **Frontend:** React (Vite), `useState`, `fetch`

## Estrutura

```
animes-api/
├── prisma/            # schema e migrations
├── src/
│   ├── config/        # conexão com o banco (Prisma)
│   ├── controllers/   # regras de cada rota
│   ├── middlewares/   # autenticação (JWT)
│   ├── models/        # acesso ao banco
│   └── routes/        # definição das rotas
├── uploads/           # imagens enviadas
├── frontend/          # aplicação React
└── server.js
```

## Como rodar

### Pré-requisitos
Node.js, XAMPP (MySQL/MariaDB) e Git.

### 1. Backend
1. Instale as dependências: `npm install`
2. Copie `.env.example` para `.env` e ajuste os valores.
3. Inicie o MySQL no XAMPP e crie o banco `animes_db` (phpMyAdmin).
4. Crie as tabelas: `npx prisma migrate deploy`
5. Gere o cliente do Prisma: `npx prisma generate`
6. Inicie o servidor: `npm run dev`

O servidor roda em `http://localhost:3000` e a documentação Swagger em `http://localhost:3000/api-docs`.

### 2. Frontend
1. Entre na pasta: `cd frontend`
2. Instale as dependências: `npm install`
3. Copie `.env.example` para `.env`.
4. Inicie: `npm run dev`

O frontend roda em `http://localhost:5173`.

## Variáveis de ambiente

**Backend (`.env`)**
```
PORT=3000
JWT_SECRET=troque_por_uma_chave_secreta
DATABASE_URL="mysql://root:@localhost:3306/animes_db"
```

**Frontend (`frontend/.env`)**
```
VITE_API_URL=http://localhost:3000
```

## Rotas da API

| Método | Rota | Descrição | Token |
|---|---|---|---|
| POST | `/usuarios` | Cadastra usuário (senha com hash) | Não |
| POST | `/login` | Faz login e devolve o token JWT | Não |
| GET | `/animes` | Lista os animes | Conforme o projeto |
| GET | `/animes/:id` | Busca um anime | Conforme o projeto |
| POST | `/animes` | Cadastra anime | Sim |
| PUT | `/animes/:id` | Atualiza anime | Sim |
| DELETE | `/animes/:id` | Exclui anime | Sim |
| POST | `/upload` | Envia imagem (campo `imagem`) | Conforme o projeto |

Rotas protegidas exigem o cabeçalho `Authorization: Bearer <token>`.

**Códigos de resposta:** 200/201/204 sucesso, 400 dados inválidos, 401 sem login ou token inválido, 404 não encontrado, 409 e-mail já cadastrado.

## Autor

João Pedro