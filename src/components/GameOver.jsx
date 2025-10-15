import React from 'react';

const GameOver = ({ isVisible, title, message, onRestart }) => {
  if (!isVisible) return null;

  return (
    <div className="absolute inset-0 bg-white/95 flex items-center justify-center rounded-lg z-50">
      <div className="text-center p-8">
        <h2 className="text-4xl font-bold mb-4 text-text-primary">
          {title}
        </h2>
        <p className="text-xl mb-6 text-text-primary">
          {message}
        </p>
        <button
          onClick={onRestart}
          className="bg-button-bg hover:bg-button-hover text-white font-bold py-4 px-6 rounded-md text-lg transition-colors duration-300"
        >
          Try Again
        </button>
      </div>
    </div>
  );
};

export default GameOver;
