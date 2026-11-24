import { Router } from 'express';
import { upload } from '../middlewares/upload.js';
import { autenticar } from '../middlewares/autenticar.js';
import { enviarImagem } from '../controllers/uploadController.js';

const router = Router();

/**
 * @openapi
 * /upload:
 *   post:
 *     summary: Envia a imagem de capa (JPEG, PNG ou WEBP, até 2 MB)
 *     tags: [Upload]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               imagem: { type: string, format: binary }
 *     responses:
 *       201: { description: Imagem salva em /uploads }
 *       400: { description: Arquivo inválido ou grande demais }
 *       401: { description: Token ausente ou inválido }
 */
router.post('/', autenticar, upload.single('imagem'), enviarImagem);

export default router;
