const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let tasks = [
  {
    id: "task-1",
    title: "Configurar ambiente Docker",
    description: "Criar Dockerfiles e docker-compose para o projeto.",
    status: "done",
    priority: "high",
    createdAt: new Date().toISOString()
  },
  {
    id: "task-2",
    title: "Criar API REST com Express",
    description: "Implementar endpoints CRUD para as tarefas.",
    status: "done",
    priority: "high",
    createdAt: new Date().toISOString()
  },
  {
    id: "task-3",
    title: "Desenvolver interface React",
    description: "Criar componentes do Kanban Board com React 18.",
    status: "in_progress",
    priority: "high",
    createdAt: new Date().toISOString()
  },
  {
    id: "task-4",
    title: "Integrar front com back via REST",
    description: "Conectar o frontend à API usando fetch/async-await.",
    status: "in_progress",
    priority: "medium",
    createdAt: new Date().toISOString()
  },
  {
    id: "task-5",
    title: "Escrever testes unitários",
    description: "Cobrir os principais fluxos com validações de QA.",
    status: "todo",
    priority: "medium",
    createdAt: new Date().toISOString()
  },
  {
    id: "task-6",
    title: "Deploy em Nuvem (Vercel / Render)",
    description: "Publicar aplicação com alta disponibilidade.",
    status: "todo",
    priority: "low",
    createdAt: new Date().toISOString()
  }
];

// Rota de saúde
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', stack: 'Node.js + Express (Vercel Serverless)', timestamp: new Date().toISOString() });
});

// Listar tarefas
app.get('/api/tasks', (req, res) => {
  const { status } = req.query;
  if (status) return res.json(tasks.filter(t => t.status === status));
  res.json(tasks);
});

// Criar tarefa
app.post('/api/tasks', (req, res) => {
  const { title, description, priority = 'medium' } = req.body;
  if (!title) return res.status(400).json({ error: 'Título é obrigatório' });
  const task = {
    id: 'task-' + Date.now(),
    title,
    description: description || '',
    status: 'todo',
    priority,
    createdAt: new Date().toISOString()
  };
  tasks.push(task);
  res.status(201).json(task);
});

// Atualizar tarefa
app.patch('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: 'Tarefa não encontrada' });
  if (req.body.title !== undefined) task.title = req.body.title;
  if (req.body.description !== undefined) task.description = req.body.description;
  if (req.body.status !== undefined) task.status = req.body.status;
  if (req.body.priority !== undefined) task.priority = req.body.priority;
  res.json(task);
});

// Deletar tarefa
app.delete('/api/tasks/:id', (req, res) => {
  tasks = tasks.filter(t => t.id !== req.params.id);
  res.status(204).send();
});

module.exports = app;
