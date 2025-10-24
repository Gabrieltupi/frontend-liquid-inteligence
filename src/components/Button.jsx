import React from 'react';
import './Button.css';

const Button = ({ children, variant = 'primary', onClick, type = 'button', disabled = false }) => {
  const className = `button ${variant}`;
  return (
    <button className={className} onClick={onClick} type={type} disabled={disabled}>
      {children}
    </button>
  );
};

export default Button;
