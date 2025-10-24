import React from 'react';
import './Loading.css';

const Loading = ({ type = 'spinner', message = 'Carregando...', fullScreen = false }) => {
  if (type === 'spinner') {
    return (
      <div className={`loading-container ${fullScreen ? 'full-screen' : ''}`}>
        <div className="spinner"></div>
        {message && <p className="loading-message">{message}</p>}
      </div>
    );
  } else if (type === 'shimmer') {
    return (
      <div className={`loading-shimmer-container ${fullScreen ? 'full-screen' : ''}`}>
        <div className="shimmer-effect loading-shimmer-bar"></div>
        <div className="shimmer-effect loading-shimmer-bar short"></div>
        <div className="shimmer-effect loading-shimmer-bar medium"></div>
      </div>
    );
  }
  return null;
};

export default Loading;
