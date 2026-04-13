import React, { useState, useEffect } from 'react';
import TaskInput from '../components/TaskInput';
import TaskList from '../components/TaskList';

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); 
    return () => clearTimeout(timer);
  }, []);

  const addTask = (text) => {
    const newTask = { id: Date.now(), text };
    setTasks([...tasks, newTask]);
  };

  const removeTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  if (loading) {
    return <h2>Carregando tarefas...</h2>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Minha Lista de Tarefas</h1>
      <TaskInput addTask={addTask} />
      <hr />
      <TaskList tasks={tasks} removeTask={removeTask} />
    </div>
  );
};

export default Home;