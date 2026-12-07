import React from 'react';
import './Light.css';

function Light({ color, isActive, disabled, onClick }) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={`light light--${color} ${isActive ? 'light--active' : 'light--inactive'}`}
      onClick={onClick}
    >
      <span className="light__label">{color}</span>
    </button>
  );
}

export default Light;