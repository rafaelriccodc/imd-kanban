# IMD Kanban Board 🚀

Aplicação fullstack de gerenciamento de tarefas no estilo Kanban, desenvolvida com a stack do **Perfil 05** do Edital 001/2026 — IMD/UFRN.

## 🛠️ Stack

| Camada | Tecnologia |
|---|---|
| **Front-end** | React 18 + Vite |
| **Back-end** | Node.js + Express |
| **API** | REST (JSON) |
| **Containerização** | Docker + Docker Compose |
| **Versionamento** | Git |

## 📁 Estrutura

```
perfil5-webapp/
├── docker-compose.yml      # Orquestra todos os serviços
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│       ├── index.js         # Entry point da API
│       ├── routes/
│       │   └── tasks.js     # CRUD de tarefas (GET, POST, PATCH, DELETE)
│       └── data/
│           └── store.js     # Store em memória (simula DB)
└── frontend/
    ├── Dockerfile           # Build multi-stage + nginx
    ├── nginx.conf           # Proxy reverso para /api
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx           # Estado global + lógica
        ├── components/
        │   ├── Board.jsx     # Colunas do Kanban
        │   ├── TaskCard.jsx  # Card de tarefa
        │   └── AddTaskModal.jsx
        └── services/
            └── api.js        # Wrapper para a REST API
```

## 🚀 Como rodar

### Com Docker (recomendado)

```bash
# Sobe frontend (porta 80) + backend (porta 3001)
docker compose up --build
```
Acesse: **http://localhost**

### Sem Docker (modo dev)

**Backend:**
```bash
cd backend
npm install
npm run dev        # http://localhost:3001
```

**Frontend (outro terminal):**
```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
```

## 🔌 Endpoints da API

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/api/health` | Status da API |
| `GET` | `/api/tasks` | Listar todas as tarefas |
| `GET` | `/api/tasks?status=todo` | Filtrar por status |
| `POST` | `/api/tasks` | Criar tarefa |
| `PATCH` | `/api/tasks/:id` | Atualizar tarefa (parcial) |
| `DELETE` | `/api/tasks/:id` | Remover tarefa |

### Exemplo — criar tarefa
```bash
curl -X POST http://localhost:3001/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Nova tarefa", "description": "Detalhes", "priority": "high"}'
```

## ✨ Funcionalidades

- ✅ Kanban com 3 colunas: **A Fazer / Em Progresso / Concluído**
- ✅ Criar tarefas via modal com título, descrição e prioridade
- ✅ Mover tarefas entre colunas (avançar/voltar)
- ✅ Remover tarefas
- ✅ Indicador de status da API em tempo real
- ✅ Design dark mode responsivo

---

*IMD/UFRN — Projetos ACER · AEI · PRICE | Perfil 05 — Desenvolvedor de Software Jr Web*
