import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Todo.css';

const Todo = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const navigate = useNavigate();

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title,
      description,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTitle('');
    setDescription('');
  };

  const toggleTaskCompletion = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="todo-container">
      <div className="todo-card">
        <h2>My Todo List</h2>
        
        <form className="todo-form" onSubmit={handleAddTask}>
          <input 
            type="text" 
            placeholder="Task Title" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea 
            placeholder="Task Description" 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="3"
          />
          <button type="submit" className="btn-add">Add Task</button>
        </form>

        <div className="task-list">
          {tasks.length === 0 ? (
            <p className="no-tasks">No tasks yet. Add one above!</p>
          ) : (
            tasks.map(task => (
              <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                <div className="task-content" onClick={() => toggleTaskCompletion(task.id)}>
                  <h3>{task.title}</h3>
                  {task.description && <p>{task.description}</p>}
                </div>
                <button className="btn-delete" onClick={() => deleteTask(task.id)}>Delete</button>
              </div>
            ))
          )}
        </div>

        <button className="btn-back" onClick={() => navigate('/profile')}>
          Back to Profile
        </button>
      </div>
    </div>
  );
};

export default Todo;
