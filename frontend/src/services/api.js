const BASE_URL = '/api';

export const api = {
  async getTasks() {
    const res = await fetch(`${BASE_URL}/tasks`);
    if (!res.ok) throw new Error('Erro ao buscar tarefas');
    return res.json();
  },

  async createTask(data) {
    const res = await fetch(`${BASE_URL}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Erro ao criar tarefa');
    return res.json();
  },

  async updateTask(id, data) {
    const res = await fetch(`${BASE_URL}/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Erro ao atualizar tarefa');
    return res.json();
  },

  async deleteTask(id) {
    const res = await fetch(`${BASE_URL}/tasks/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Erro ao deletar tarefa');
  },

  async healthCheck() {
    const res = await fetch(`${BASE_URL}/health`);
    return res.json();
  },
};
