import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import produtosRouter from './routes/produtos.js';

// Carrega as variáveis de ambiente do .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rota base de verificação do status da API
app.get('/api/status', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    message: 'Backend do Trabalho Final de PP funcionando perfeitamente!'
  });
});

// Rotas da API
app.use('/api/produtos', produtosRouter);

// Handler para rotas inexistentes
app.use((req, res) => {
  res.status(404).json({ error: 'Rota não encontrada.' });
});

// Inicialização do servidor
app.listen(PORT, () => {
  console.log(`===================================================`);
  console.log(` Servidor rodando com sucesso!`);
  console.log(` URL Local: http://localhost:${PORT}`);
  console.log(` Status da API: http://localhost:${PORT}/api/status`);
  console.log(`===================================================`);
});
