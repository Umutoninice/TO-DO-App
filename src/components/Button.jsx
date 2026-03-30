import React from 'react';
import './Button.css';

/**
 * Reusable Button component with rich styling.
 * 
 * @param {string} title - The text shown on the button
 * @param {string} bgColor - Dynamic background color
 * @param {Function} onClick - Click handler
 */
const Button = ({ title, bgColor, onClick, className = '' }) => {
  return (
    <button
      className={`custom-button ${className}`}
      style={{ backgroundColor: bgColor || 'var(--accent-color)' }}
      onClick={onClick}
    >
      <span className="button-content">{title}</span>
    </button>
  );
};

export default Button;
