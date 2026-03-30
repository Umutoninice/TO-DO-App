import React, { useState } from 'react';
import Button from './components/Button';
import Todo from './components/Todo';
import './App.css';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Web Tech assignment', completed: true },
    { id: 2, text: 'Final exam preparations', completed: false },
    { id: 3, text: 'Sports practice', completed: true },
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleAddTodo = () => {
    if (inputValue.trim() === '') return;
    
    const newTodo = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false,
    };
    
    setTodos([newTodo, ...todos]);
    setInputValue('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="app-container glass-panel">
      <header className="app-header">
        <h1 className="app-title">TO DO APP</h1>
        <p className="app-subtitle">Elevate your productivity</p>
      </header>

      <div className="input-container">
        <input
          type="text"
          className="todo-input"
          placeholder="What needs to be done?"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <Button 
          title="Add Task" 
          bgColor="var(--accent-color)" 
          onClick={handleAddTodo} 
        />
      </div>

      <ul className="todo-list">
        {todos.length === 0 ? (
          <li className="empty-state">No active tasks. You're all caught up!</li>
        ) : (
          todos.map((todo) => (
            <Todo
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))
        )}
      </ul>
    </div>
  );
}

export default App;
