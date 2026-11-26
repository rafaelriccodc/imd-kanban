import React from 'react';

const PRIORITY_COLORS = {
  high: '#ef4444',
  medium: '#f59e0b',
  low: '#10b981',
};

const PRIORITY_LABELS = {
  high: 'Alta',
  medium: 'Média',
  low: 'Baixa',
};

export function TaskCard({ task, onMove, onDelete }) {
  const statuses = ['todo', 'in_progress', 'done'];
  const currentIdx = statuses.indexOf(task.status);

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <span
          style={{
            ...styles.priority,
            backgroundColor: PRIORITY_COLORS[task.priority] + '22',
            color: PRIORITY_COLORS[task.priority],
            border: `1px solid ${PRIORITY_COLORS[task.priority]}44`,
          }}
        >
          ● {PRIORITY_LABELS[task.priority]}
        </span>
        <button
          style={styles.deleteBtn}
          onClick={() => onDelete(task.id)}
          title="Remover tarefa"
        >
          ✕
        </button>
      </div>

      <h3 style={styles.title}>{task.title}</h3>
      {task.description && <p style={styles.desc}>{task.description}</p>}

      <div style={styles.actions}>
        {currentIdx > 0 && (
          <button
            style={styles.moveBtn}
            onClick={() => onMove(task.id, statuses[currentIdx - 1])}
          >
            ← Voltar
          </button>
        )}
        {currentIdx < statuses.length - 1 && (
          <button
            style={{ ...styles.moveBtn, ...styles.moveBtnPrimary }}
            onClick={() => onMove(task.id, statuses[currentIdx + 1])}
          >
            Avançar →
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: '#1e1e2e',
    border: '1px solid #313244',
    borderRadius: '10px',
    padding: '14px',
    marginBottom: '12px',
    transition: 'transform 0.15s, box-shadow 0.15s',
    cursor: 'default',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px',
  },
  priority: {
    fontSize: '11px',
    fontWeight: '600',
    padding: '2px 8px',
    borderRadius: '999px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  deleteBtn: {
    background: 'transparent',
    border: 'none',
    color: '#6c7086',
    cursor: 'pointer',
    fontSize: '14px',
    padding: '2px 6px',
    borderRadius: '4px',
    transition: 'color 0.2s',
  },
  title: {
    margin: '0 0 6px',
    fontSize: '14px',
    fontWeight: '600',
    color: '#cdd6f4',
    lineHeight: 1.4,
  },
  desc: {
    margin: '0 0 12px',
    fontSize: '12px',
    color: '#6c7086',
    lineHeight: 1.5,
  },
  actions: {
    display: 'flex',
    gap: '6px',
    justifyContent: 'flex-end',
    marginTop: '8px',
  },
  moveBtn: {
    background: '#313244',
    border: '1px solid #45475a',
    color: '#cdd6f4',
    borderRadius: '6px',
    padding: '4px 10px',
    fontSize: '12px',
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
  moveBtnPrimary: {
    background: '#7c3aed',
    border: '1px solid #6d28d9',
    color: '#fff',
  },
};
