import { Router } from 'express';
import { cadastrar, login, listar } from '../controllers/usuariosController.js';
import { autenticar } from '../middlewares/autenticar.js';

const router = Router();

/**
 * @openapi
 * /usuarios:
 *   post:
 *     summary: Cadastra um novo usuário (senha é criptografada)
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nome, email, senha]
 *             properties:
 *               nome: { type: string, example: Maria }
 *               email: { type: string, example: maria@email.com }
 *               senha: { type: string, example: "123456" }
 *     responses:
 *       201: { description: Usuário criado }
 *       400: { description: Dados inválidos }
 *       409: { description: Email já cadastrado }
 *   get:
 *     summary: Lista os usuários (sem exibir senhas)
 *     tags: [Usuários]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Lista de usuários }
 *       401: { description: Token ausente ou inválido }
 */
router.post('/usuarios', cadastrar);
router.get('/usuarios', autenticar, listar);

/**
 * @openapi
 * /login:
 *   post:
 *     summary: Realiza login e retorna o token (crachá digital)
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, senha]
 *             properties:
 *               email: { type: string, example: maria@email.com }
 *               senha: { type: string, example: "123456" }
 *     responses:
 *       200: { description: Login realizado, retorna o token }
 *       400: { description: Campos faltando }
 *       401: { description: Credenciais incorretas }
 */
router.post('/login', login);

export default router;
