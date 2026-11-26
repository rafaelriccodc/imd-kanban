# TaskFlow 🚀

Uma plataforma fullstack moderna e intuitiva para gerenciamento visual de tarefas e fluxos de trabalho no padrão Kanban.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/frontend-React%2018-61dafb.svg)
![Node](https://img.shields.io/badge/backend-Node.js%20%7C%20Express-339933.svg)
![Docker](https://img.shields.io/badge/container-Docker-2496ed.svg)

---

## 🛠️ Stack Tecnológica

| Camada | Tecnologia |
|---|---|
| **Front-end** | React 18 (Componentes funcionais, Hooks, Design System dark mode) |
| **Back-end** | Node.js + Express (API RESTful com validação e paginação) |
| **Containerização** | Docker & Docker Compose |
| **Versionamento** | Git (GitFlow, branches semânticas) |
| **Nuvem** | Deploy Serverless nativo (Vercel) e Containers (Render / Docker) |

---

## 📁 Arquitetura do Projeto

```
taskflow/
├── docker-compose.yml      # Orquestração de containers e rede bridge
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│       ├── index.js         # Entrypoint da API REST
│       ├── routes/
│       │   └── tasks.js     # Endpoints CRUD (GET, POST, PATCH, DELETE)
│       └── data/
│           └── store.js     # Camada de persistência
└── frontend/
    ├── Dockerfile           # Multi-stage build + Nginx
    ├── vite.config.js
    └── src/
        ├── App.jsx           # Gestão de estado global
        ├── components/
        │   ├── Board.jsx     # Colunas e métricas de fluxo
        │   ├── TaskCard.jsx  # Card interativo
        │   └── AddTaskModal.jsx
        └── services/
            └── api.js        # Cliente HTTP desacoplado
```

---

## ⚡ Como Executar

### 1. Com Docker Compose (Recomendado)
```bash
docker compose up --build
```
Acesse a aplicação em **http://localhost:3001** (ou porta 80).

### 2. Modo Desenvolvimento Local
```bash
# Backend
cd backend
npm install
npm run dev

# Frontend (outro terminal)
cd frontend
npm install
npm run dev
```

---

## 🔌 Endpoints da API REST

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/api/health` | Status de integridade do serviço |
| `GET` | `/api/tasks` | Listagem geral de tarefas |
| `GET` | `/api/tasks?status=in_progress` | Filtro por status |
| `POST` | `/api/tasks` | Cadastro de nova tarefa |
| `PATCH` | `/api/tasks/:id` | Atualização parcial (status, prioridade) |
| `DELETE` | `/api/tasks/:id` | Remoção de tarefa |

---

## ✨ Funcionalidades Principais
* 📋 Gestão de etapas em colunas: **A Fazer**, **Em Progresso** e **Concluído**.
* ⚡ Movimentação ágil e bidirecional de cards.
* 🏷️ Níveis de prioridade: **Alta**, **Média** e **Baixa** com diferenciação cromática.
* 🔍 Filtros dinâmicos e pesquisa por palavras-chave em tempo real.
* 💾 Persistência com sincronização contínua e tolerância a falhas.
* 🎨 Interface escura (Dark Theme) responsiva para desktop e dispositivos móveis.
