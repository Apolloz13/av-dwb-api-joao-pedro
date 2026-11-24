import { Router } from 'express';
import * as c from '../controllers/animesController.js';
import { autenticar } from '../middlewares/autenticar.js';

const router = Router();

// Todas as rotas de animes exigem token
router.use(autenticar);

/**
 * @openapi
 * /animes:
 *   get:
 *     summary: Lista todos os animes
 *     tags: [Animes]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Lista de animes }
 *       401: { description: Token ausente ou inválido }
 *   post:
 *     summary: Cadastra um novo anime
 *     tags: [Animes]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [titulo, genero]
 *             properties:
 *               titulo: { type: string, example: Fullmetal Alchemist Brotherhood }
 *               genero: { type: string, example: Aventura }
 *               estudio: { type: string, example: Bones }
 *               ano: { type: integer, example: 2009 }
 *               episodios: { type: integer, example: 64 }
 *               nota: { type: number, example: 9.5 }
 *               status: { type: string, enum: [assistindo, concluido, quero assistir] }
 *               sinopse: { type: string }
 *               capa: { type: string, example: /uploads/capa.jpg }
 *     responses:
 *       201: { description: Anime criado }
 *       400: { description: Dados inválidos }
 *       401: { description: Token ausente ou inválido }
 */
router.get('/', c.listar);
router.post('/', c.criar);

/**
 * @openapi
 * /animes/{id}:
 *   get:
 *     summary: Consulta um anime pelo ID
 *     tags: [Animes]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: integer } }
 *     responses:
 *       200: { description: Anime encontrado }
 *       404: { description: Anime não encontrado }
 *   put:
 *     summary: Edita um anime existente
 *     tags: [Animes]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: integer } }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titulo: { type: string }
 *               genero: { type: string }
 *               nota: { type: number }
 *               status: { type: string }
 *     responses:
 *       200: { description: Anime atualizado }
 *       400: { description: Dados inválidos }
 *       404: { description: Anime não encontrado }
 *   delete:
 *     summary: Exclui um anime
 *     tags: [Animes]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: integer } }
 *     responses:
 *       204: { description: Anime excluído }
 *       404: { description: Anime não encontrado }
 */
router.get('/:id', c.buscar);
router.put('/:id', c.atualizar);
router.delete('/:id', c.excluir);

export default router;
