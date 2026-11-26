const { v4: uuidv4 } = require('uuid');

// Banco de dados em memória (simula um DB)
let tasks = [
  {
    id: uuidv4(),
    title: 'Configurar ambiente Docker',
    description: 'Criar Dockerfiles e docker-compose para o projeto.',
    status: 'done',
    priority: 'high',
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    title: 'Criar API REST com Express',
    description: 'Implementar endpoints CRUD para as tarefas.',
    status: 'done',
    priority: 'high',
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    title: 'Desenvolver interface React',
    description: 'Criar componentes do Kanban Board com drag and drop.',
    status: 'in_progress',
    priority: 'high',
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    title: 'Integrar front com back via REST',
    description: 'Conectar o frontend à API usando fetch/axios.',
    status: 'in_progress',
    priority: 'medium',
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    title: 'Escrever testes unitários',
    description: 'Cobrir os principais fluxos com Jest.',
    status: 'todo',
    priority: 'medium',
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    title: 'Deploy no servidor',
    description: 'Publicar aplicação usando CI/CD.',
    status: 'todo',
    priority: 'low',
    createdAt: new Date().toISOString(),
  },
];

module.exports = { tasks };
