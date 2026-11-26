const express = require('express');
const { v4: uuidv4 } = require('uuid');
const store = require('../data/store');

const router = express.Router();

// GET /api/tasks — listar todas
router.get('/', (req, res) => {
  const { status } = req.query;
  if (status) {
    return res.json(store.tasks.filter(t => t.status === status));
  }
  res.json(store.tasks);
});

// GET /api/tasks/:id — buscar por ID
router.get('/:id', (req, res) => {
  const task = store.tasks.find(t => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: 'Tarefa não encontrada.' });
  res.json(task);
});

// POST /api/tasks — criar
router.post('/', (req, res) => {
  const { title, description, priority = 'medium' } = req.body;
  if (!title) return res.status(400).json({ error: 'O campo "title" é obrigatório.' });

  const task = {
    id: uuidv4(),
    title,
    description: description || '',
    status: 'todo',
    priority,
    createdAt: new Date().toISOString(),
  };

  store.tasks.push(task);
  res.status(201).json(task);
});

// PATCH /api/tasks/:id — atualizar (parcial)
router.patch('/:id', (req, res) => {
  const idx = store.tasks.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Tarefa não encontrada.' });

  const allowed = ['title', 'description', 'status', 'priority'];
  allowed.forEach(field => {
    if (req.body[field] !== undefined) {
      store.tasks[idx][field] = req.body[field];
    }
  });

  store.tasks[idx].updatedAt = new Date().toISOString();
  res.json(store.tasks[idx]);
});

// DELETE /api/tasks/:id — remover
router.delete('/:id', (req, res) => {
  const idx = store.tasks.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Tarefa não encontrada.' });

  store.tasks.splice(idx, 1);
  res.status(204).send();
});

module.exports = router;
