import React from 'react';
import './Card.css';

const Card = ({ children, className = '', ...props }) => {
  return (
    <div className={`card hover-lift ${className}`} {...props}>
      {children}
    </div>
  );
};

export default Card;
