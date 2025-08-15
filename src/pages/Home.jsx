import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';

const Home = () => {
  const { tasks, removeTask, editTask, toggleTask } = useContext(TaskContext);
  const [editingTask, setEditingTask] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  const handleEdit = (task) => {
    setEditingTask(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description || '');
  };

  const handleSaveEdit = (taskId) => {
    editTask({
      id: taskId,
      title: editTitle,
      description: editDescription,
      completed: tasks.find(t => t.id === taskId).completed
    });
    setEditingTask(null);
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
    setEditTitle('');
    setEditDescription('');
  };

  return (
    <div className="home-container">
      <h1 className="home-title">Lista de Tarefas</h1>
      <Link to="/add-task">
        <button className="btn btn-primary add-task-btn">
          Adicionar Nova Tarefa
        </button>
      </Link>

      {tasks.length === 0 ? (
        <p className="empty-message">Nenhuma tarefa encontrada. Adicione uma nova tarefa!</p>
      ) : (
        <div className="tasks-list">
          {tasks.map(task => (
            <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              {editingTask === task.id ? (
                <div className="edit-form">
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="edit-input"
                  />
                  <textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="edit-textarea"
                  />
                  <button onClick={() => handleSaveEdit(task.id)} className="btn btn-success">
                    Salvar
                  </button>
                  <button onClick={handleCancelEdit} className="btn btn-secondary">
                    Cancelar
                  </button>
                </div>
              ) : (
                <div>
                  <h3 className={`task-title ${task.completed ? 'strikethrough' : ''}`}>
                    {task.title}
                  </h3>
                  {task.description && <p className="task-description">{task.description}</p>}
                  <div className="task-actions">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className={`btn ${task.completed ? 'btn-secondary' : 'btn-success'}`}
                    >
                      {task.completed ? 'Desmarcar' : 'Concluir'}
                    </button>
                    <button
                      onClick={() => handleEdit(task)}
                      className="btn btn-warning"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => removeTask(task.id)}
                      className="btn btn-danger"
                    >
                      Excluir
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
