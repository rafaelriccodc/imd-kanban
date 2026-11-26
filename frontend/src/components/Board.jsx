import React from 'react';
import { TaskCard } from './TaskCard';

const COLUMNS = [
  { key: 'todo', label: '📋 A Fazer', color: '#6c7086' },
  { key: 'in_progress', label: '⚡ Em Progresso', color: '#f59e0b' },
  { key: 'done', label: '✅ Concluído', color: '#10b981' },
];

export function Board({ tasks, onMove, onDelete }) {
  return (
    <div style={styles.board}>
      {COLUMNS.map(col => {
        const colTasks = tasks.filter(t => t.status === col.key);
        return (
          <div key={col.key} style={styles.column}>
            <div style={styles.colHeader}>
              <span style={{ ...styles.colTitle, color: col.color }}>{col.label}</span>
              <span style={styles.badge}>{colTasks.length}</span>
            </div>
            <div style={styles.colBody}>
              {colTasks.length === 0 ? (
                <div style={styles.empty}>Nenhuma tarefa aqui</div>
              ) : (
                colTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onMove={onMove}
                    onDelete={onDelete}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

const styles = {
  board: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px',
    padding: '24px',
    flex: 1,
    overflowX: 'auto',
    minHeight: 0,
  },
  column: {
    background: '#181825',
    borderRadius: '12px',
    border: '1px solid #313244',
    display: 'flex',
    flexDirection: 'column',
    minHeight: '200px',
  },
  colHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 16px',
    borderBottom: '1px solid #313244',
  },
  colTitle: {
    fontWeight: '700',
    fontSize: '14px',
    letterSpacing: '0.3px',
  },
  badge: {
    background: '#313244',
    color: '#a6adc8',
    borderRadius: '999px',
    padding: '2px 8px',
    fontSize: '12px',
    fontWeight: '600',
  },
  colBody: {
    padding: '12px',
    flex: 1,
    overflowY: 'auto',
  },
  empty: {
    textAlign: 'center',
    color: '#45475a',
    fontSize: '13px',
    marginTop: '24px',
    fontStyle: 'italic',
  },
};
