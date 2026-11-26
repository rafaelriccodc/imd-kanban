import React, { useState, useEffect, useCallback } from 'react';
import { Board } from './components/Board';
import { AddTaskModal } from './components/AddTaskModal';
import { api } from './services/api';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [apiStatus, setApiStatus] = useState(null);

  const fetchTasks = useCallback(async () => {
    try {
      const data = await api.getTasks();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError('Não foi possível conectar à API. Verifique se o backend está rodando.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
    api.healthCheck().then(setApiStatus).catch(() => setApiStatus({ status: 'offline' }));
  }, [fetchTasks]);

  async function handleAddTask(data) {
    const newTask = await api.createTask(data);
    setTasks(prev => [...prev, newTask]);
  }

  async function handleMove(id, newStatus) {
    const updated = await api.updateTask(id, { status: newStatus });
    setTasks(prev => prev.map(t => (t.id === id ? updated : t)));
  }

  async function handleDelete(id) {
    await api.deleteTask(id);
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  const stats = {
    todo: tasks.filter(t => t.status === 'todo').length,
    in_progress: tasks.filter(t => t.status === 'in_progress').length,
    done: tasks.filter(t => t.status === 'done').length,
  };

  return (
    <div style={styles.app}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.logo}>⚡</div>
          <div>
            <h1 style={styles.appTitle}>IMD Kanban Board</h1>
            <p style={styles.appSubtitle}>Projetos ACER · AEI · PRICE</p>
          </div>
        </div>

        <div style={styles.headerRight}>
          <div style={styles.statPills}>
            <span style={styles.statPill}>📋 {stats.todo} a fazer</span>
            <span style={{ ...styles.statPill, color: '#f59e0b' }}>⚡ {stats.in_progress} em progresso</span>
            <span style={{ ...styles.statPill, color: '#10b981' }}>✅ {stats.done} concluídas</span>
          </div>

          <div style={{ ...styles.apiPill, color: apiStatus?.status === 'ok' ? '#10b981' : '#ef4444' }}>
            ● API {apiStatus?.status === 'ok' ? 'online' : 'offline'}
          </div>

          <button style={styles.addBtn} onClick={() => setShowModal(true)}>
            + Nova Tarefa
          </button>
        </div>
      </header>

      {/* Conteúdo */}
      {loading ? (
        <div style={styles.center}>
          <div style={styles.spinner} />
          <p style={{ color: '#6c7086', marginTop: '16px' }}>Carregando tarefas...</p>
        </div>
      ) : error ? (
        <div style={styles.center}>
          <div style={styles.errorBox}>
            <p style={{ color: '#ef4444', margin: 0 }}>⚠️ {error}</p>
            <button style={styles.retryBtn} onClick={fetchTasks}>Tentar novamente</button>
          </div>
        </div>
      ) : (
        <Board tasks={tasks} onMove={handleMove} onDelete={handleDelete} />
      )}

      {/* Modal */}
      {showModal && (
        <AddTaskModal onAdd={handleAddTask} onClose={() => setShowModal(false)} />
      )}

      {/* Footer */}
      <footer style={styles.footer}>
        Stack: React · Node.js · Express · Docker · REST API &nbsp;|&nbsp; IMD/UFRN 2026
      </footer>
    </div>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    background: '#11111b',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 24px',
    background: '#1e1e2e',
    borderBottom: '1px solid #313244',
    flexWrap: 'wrap',
    gap: '12px',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
  },
  logo: {
    fontSize: '32px',
    lineHeight: 1,
  },
  appTitle: {
    margin: 0,
    color: '#cdd6f4',
    fontSize: '20px',
    fontWeight: '700',
  },
  appSubtitle: {
    margin: '2px 0 0',
    color: '#6c7086',
    fontSize: '12px',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexWrap: 'wrap',
  },
  statPills: {
    display: 'flex',
    gap: '8px',
  },
  statPill: {
    background: '#313244',
    color: '#a6adc8',
    borderRadius: '999px',
    padding: '4px 12px',
    fontSize: '12px',
    fontWeight: '500',
  },
  apiPill: {
    fontSize: '12px',
    fontWeight: '600',
  },
  addBtn: {
    background: '#7c3aed',
    border: 'none',
    color: '#fff',
    borderRadius: '8px',
    padding: '9px 18px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  center: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinner: {
    width: '40px',
    height: '40px',
    border: '3px solid #313244',
    borderTopColor: '#7c3aed',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
  errorBox: {
    background: '#1e1e2e',
    border: '1px solid #ef444433',
    borderRadius: '12px',
    padding: '24px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  retryBtn: {
    background: '#313244',
    border: '1px solid #45475a',
    color: '#cdd6f4',
    borderRadius: '8px',
    padding: '8px 16px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  footer: {
    padding: '12px 24px',
    textAlign: 'center',
    color: '#45475a',
    fontSize: '12px',
    borderTop: '1px solid #1e1e2e',
  },
};
