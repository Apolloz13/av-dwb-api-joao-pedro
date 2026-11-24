export function enviarImagem(req, res) {
  if (!req.file) {
    return res.status(400).json({ erro: 'Nenhuma imagem enviada. Use o campo "imagem".' });
  }
  res.status(201).json({
    mensagem: 'Imagem enviada com sucesso.',
    arquivo: req.file.filename,
    url: `/uploads/${req.file.filename}`,
  });
}
