const express = require('express');
const cors = require('cors');
const path = require('path');
const tasksRouter = require('./routes/tasks');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Servir frontend estático
app.use(express.static(path.join(__dirname, '../public')));

// Rota de saúde da API
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', stack: 'Node.js + Express', timestamp: new Date().toISOString() });
});

// Rotas de tarefas
app.use('/api/tasks', tasksRouter);

// Fallback para SPA
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(__dirname, '../public/index.html'));
  }
});

// Inicialização se rodando diretamente (local ou container)
if (require.main === module || !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 IMD Kanban WebApp rodando em http://localhost:${PORT}`);
  });
}

// Export para Vercel Serverless
module.exports = app;
