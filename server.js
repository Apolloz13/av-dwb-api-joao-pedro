import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './src/config/swagger.js';
import usuariosRoutes from './src/routes/usuariosRoutes.js';
import animesRoutes from './src/routes/animesRoutes.js';
import uploadRoutes from './src/routes/uploadRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());

// imagens enviadas ficam acessíveis em /uploads/nome-do-arquivo
app.use('/uploads', express.static(path.resolve('uploads')));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/', usuariosRoutes); // POST /usuarios, POST /login, GET /usuarios
app.use('/animes', animesRoutes);
app.use('/upload', uploadRoutes);

// rota inexistente
app.use((req, res) => res.status(404).json({ erro: 'Rota não encontrada.' }));

// tratamento de erros (inclui erros do multer)
app.use((err, req, res, next) => {
  if (err.name === 'MulterError') {
    const msg = err.code === 'LIMIT_FILE_SIZE'
      ? 'Arquivo muito grande. O limite é 2 MB.'
      : 'Erro no envio do arquivo.';
    return res.status(400).json({ erro: msg });
  }
  if (err.message === 'TIPO_INVALIDO') {
    return res.status(400).json({ erro: 'Tipo inválido. Envie JPEG, PNG ou WEBP.' });
  }
  console.error(err);
  res.status(500).json({ erro: 'Erro interno no servidor.' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor online na porta ${PORT}`);
  console.log(`Documentação: http://localhost:${PORT}/api-docs`);
});
