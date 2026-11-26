import React, { useState } from 'react';

export function AddTaskModal({ onAdd, onClose }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    await onAdd({ title: title.trim(), description: description.trim(), priority });
    setLoading(false);
    onClose();
  }

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={e => e.stopPropagation()}>
        <div style={styles.header}>
          <h2 style={styles.title}>Nova Tarefa</h2>
          <button style={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Título *</label>
          <input
            style={styles.input}
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Ex: Implementar autenticação JWT"
            autoFocus
            required
          />

          <label style={styles.label}>Descrição</label>
          <textarea
            style={{ ...styles.input, minHeight: '80px', resize: 'vertical' }}
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Descreva a tarefa..."
          />

          <label style={styles.label}>Prioridade</label>
          <select
            style={styles.input}
            value={priority}
            onChange={e => setPriority(e.target.value)}
          >
            <option value="high">🔴 Alta</option>
            <option value="medium">🟡 Média</option>
            <option value="low">🟢 Baixa</option>
          </select>

          <div style={styles.footer}>
            <button type="button" style={styles.cancelBtn} onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" style={styles.submitBtn} disabled={loading}>
              {loading ? 'Criando...' : '+ Criar Tarefa'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    backdropFilter: 'blur(4px)',
  },
  modal: {
    background: '#1e1e2e',
    border: '1px solid #313244',
    borderRadius: '14px',
    padding: '24px',
    width: '100%',
    maxWidth: '460px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  title: {
    margin: 0,
    color: '#cdd6f4',
    fontSize: '18px',
  },
  closeBtn: {
    background: 'transparent',
    border: 'none',
    color: '#6c7086',
    cursor: 'pointer',
    fontSize: '18px',
  },
  label: {
    display: 'block',
    color: '#a6adc8',
    fontSize: '12px',
    fontWeight: '600',
    marginBottom: '6px',
    marginTop: '14px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  input: {
    width: '100%',
    background: '#181825',
    border: '1px solid #313244',
    borderRadius: '8px',
    padding: '10px 12px',
    color: '#cdd6f4',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
  },
  footer: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'flex-end',
    marginTop: '24px',
  },
  cancelBtn: {
    background: '#313244',
    border: '1px solid #45475a',
    color: '#cdd6f4',
    borderRadius: '8px',
    padding: '9px 18px',
    fontSize: '14px',
    cursor: 'pointer',
  },
  submitBtn: {
    background: '#7c3aed',
    border: 'none',
    color: '#fff',
    borderRadius: '8px',
    padding: '9px 18px',
    fontSize: '14px',
    cursor: 'pointer',
    fontWeight: '600',
  },
};
