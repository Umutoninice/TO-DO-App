import React from 'react';
import Button from './Button';
import './Todo.css';

/**
 * Todo component handling the UI and logic for a single todo item.
 * 
 * @param {Object} todo - The todo object containing id, text, and completed status
 * @param {Function} onToggle - Callback to toggle completion
 * @param {Function} onDelete - Callback to delete the todo
 */
const Todo = ({ todo, onToggle, onDelete }) => {
  return (
    <li className={`todo-item glass-panel ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content" onClick={() => onToggle(todo.id)}>
        <div className={`checkbox ${todo.completed ? 'checked' : ''}`}>
          {todo.completed && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </div>
        <span className="todo-text">{todo.text}</span>
      </div>
      <div className="todo-actions">
        <Button 
          title="Delete" 
          bgColor="var(--danger-color)" 
          onClick={() => onDelete(todo.id)} 
          className="delete-btn"
        />
      </div>
    </li>
  );
};

export default Todo;
