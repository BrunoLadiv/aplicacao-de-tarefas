import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';

const AddTask = () => {
  const { addTask } = useContext(TaskContext);
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
      addTask({
        title: title.trim(),
        description: description.trim()
      });
      navigate('/');
    }
  };

  return (
    <div className="add-task-container">
      <h1 className="page-title">Adicionar Nova Tarefa</h1>

      <form onSubmit={handleSubmit} className="task-form">
        <div className="form-group">
          <label className="form-label">
            Título *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="form-input"
            placeholder="Digite o título da tarefa"
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            Descrição
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="form-textarea"
            placeholder="Digite a descrição da tarefa (opcional)"
          />
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-success"
          >
            Adicionar Tarefa
          </button>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="btn btn-secondary"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTask;
