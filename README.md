# API de Animes

API REST em Node.js + Express para um catálogo de animes.
Dados armazenados em memória (somem ao reiniciar o servidor).

## Como executar
```bash
npm install
cp .env.example .env     # edite o JWT_SECRET
npm run dev
```
Servidor: http://localhost:3000 — Documentação: http://localhost:3000/api-docs

## Rotas
| Método | Rota | Protegida | Descrição |
|---|---|---|---|
| POST | /usuarios | não | Cadastra usuário |
| GET | /usuarios | sim | Lista usuários (sem senha) |
| POST | /login | não | Retorna o token |
| POST | /animes | sim | Cadastra anime |
| GET | /animes | sim | Lista animes |
| GET | /animes/:id | sim | Consulta um anime |
| PUT | /animes/:id | sim | Edita um anime |
| DELETE | /animes/:id | sim | Exclui um anime |
| POST | /upload | sim | Envia imagem (campo `imagem`) |
| GET | /api-docs | não | Swagger |

Rotas protegidas exigem o cabeçalho `Authorization: Bearer <token>`.

## Exemplo de anime
```json
{ "titulo": "Naruto", "genero": "Ação", "estudio": "Pierrot", "ano": 2002, "episodios": 220, "nota": 8.5, "status": "concluido", "sinopse": "..." }
```
