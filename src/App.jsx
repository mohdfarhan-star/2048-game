import React, { useState, useEffect, useCallback } from 'react';
import GameBoard from './components/GameBoard';
import GameOver from './components/GameOver';
import {
  initializeGame,
  makeMove,
  getBestScore,
  setBestScore,
  saveGameState,
  loadGameState,
  GameState
} from './utils/gameLogic';

function App() {
  const [gameState, setGameState] = useState(() => initializeGame(4));
  const [bestScore, setBestScoreState] = useState(() => getBestScore());
  const [boardSize, setBoardSize] = useState(4);
  const [isAnimating, setIsAnimating] = useState(false);
  const [gameOverState, setGameOverState] = useState({
    isVisible: false,
    title: '',
    message: ''
  });

  // Load saved game on component mount
  useEffect(() => {
    const savedGame = loadGameState();
    if (savedGame && isValidGameState(savedGame)) {
      setGameState(savedGame);
      setBoardSize(savedGame.size);
    }
  }, []);

  // Save game state whenever it changes
  useEffect(() => {
    saveGameState(gameState);
  }, [gameState]);

  // Update best score when current score changes
  useEffect(() => {
    const newBestScore = setBestScore(gameState.score);
    setBestScoreState(newBestScore);
  }, [gameState.score]);

  const isValidGameState = (state) => {
    return state && 
           typeof state.score === 'number' &&
           typeof state.size === 'number' &&
           Array.isArray(state.board) &&
           state.board.length === state.size &&
           state.board.every(row => Array.isArray(row) && row.length === state.size);
  };

  const handleMove = useCallback((direction) => {
    if (isAnimating || gameState.gameOver) return;

    const previousState = GameState.clone(gameState);
    const newGameState = makeMove(gameState, direction);

    if (newGameState.moved) {
      setIsAnimating(true);
      setGameState(newGameState);

      // Handle win condition
      if (newGameState.won && !previousState.won) {
        setTimeout(() => {
          setGameOverState({
            isVisible: true,
            title: 'You Win!',
            message: 'Congratulations! You reached 2048!'
          });
        }, 300);
      }
      // Handle game over condition
      else if (newGameState.gameOver) {
        setTimeout(() => {
          setGameOverState({
            isVisible: true,
            title: 'Game Over!',
            message: 'No more moves available!'
          });
        }, 300);
      }

      // Reset animation flag
      setTimeout(() => {
        setIsAnimating(false);
      }, 200);
    }
  }, [gameState, isAnimating]);

  const handleKeyPress = useCallback((event) => {
    const keyMap = {
      'ArrowLeft': 'left',
      'ArrowRight': 'right',
      'ArrowUp': 'up',
      'ArrowDown': 'down'
    };

    const direction = keyMap[event.code];
    if (direction) {
      event.preventDefault();
      handleMove(direction);
    }
  }, [handleMove]);

  // Touch/swipe support
  const handleTouchStart = useCallback((e) => {
    const touch = e.touches[0];
    e.target.touchStartX = touch.clientX;
    e.target.touchStartY = touch.clientY;
  }, []);

  const handleTouchEnd = useCallback((e) => {
    if (!e.target.touchStartX || !e.target.touchStartY) return;

    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - e.target.touchStartX;
    const deltaY = touch.clientY - e.target.touchStartY;
    const minSwipeDistance = 50;

    if (Math.abs(deltaX) < minSwipeDistance && Math.abs(deltaY) < minSwipeDistance) {
      return;
    }

    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      handleMove(deltaX > 0 ? 'right' : 'left');
    } else {
      handleMove(deltaY > 0 ? 'down' : 'up');
    }

    e.target.touchStartX = 0;
    e.target.touchStartY = 0;
  }, [handleMove]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  const startNewGame = (size = boardSize) => {
    const newGameState = initializeGame(size);
    setGameState(newGameState);
    setBoardSize(size);
    setGameOverState({ isVisible: false, title: '', message: '' });
    setIsAnimating(false);
  };

  const handleBoardSizeChange = (e) => {
    const newSize = parseInt(e.target.value);
    startNewGame(newSize);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-game-bg to-game-bg-end flex items-center justify-center p-5">
      <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-2xl w-full">
        {/* Header */}
        <header className="flex justify-between items-center mb-5">
          <h1 className="text-5xl font-bold text-text-primary m-0">2048</h1>
          <div className="flex gap-4">
            <div className="bg-board-bg rounded-lg px-4 py-2.5 text-center min-w-20">
              <div className="text-xs text-info-bg uppercase font-bold">Score</div>
              <div className="text-xl font-bold text-white">{gameState.score}</div>
            </div>
            <div className="bg-board-bg rounded-lg px-4 py-2.5 text-center min-w-20">
              <div className="text-xs text-info-bg uppercase font-bold">Best</div>
              <div className="text-xl font-bold text-white">{bestScore}</div>
            </div>
          </div>
        </header>

        {/* Game Intro */}
        <div className="bg-info-bg p-4 rounded-lg mb-5 text-center">
          <p className="m-0 text-sm">
            <strong>HOW TO PLAY:</strong> Use your arrow keys to move the tiles. When two tiles with the same number touch, they merge into one!
          </p>
        </div>

        {/* Game Controls */}
        <div className="flex justify-between items-center mb-5 flex-wrap gap-4">
          <button
            onClick={() => startNewGame()}
            className="bg-button-bg hover:bg-button-hover text-white font-bold py-3 px-5 rounded-md text-base transition-colors duration-300"
          >
            New Game
          </button>
          <div className="flex items-center gap-2.5">
            <label htmlFor="board-size" className="font-bold">Board Size:</label>
            <select
              id="board-size"
              value={boardSize}
              onChange={handleBoardSizeChange}
              className="py-2 px-3 border-2 border-board-bg rounded-md text-base bg-white"
            >
              <option value="3">3x3</option>
              <option value="4">4x4</option>
              <option value="5">5x5</option>
              <option value="6">6x6</option>
            </select>
          </div>
        </div>

        {/* Game Container */}
        <div className="relative mb-5">
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchMove={(e) => e.preventDefault()}
          >
            <GameBoard gameState={gameState} />
          </div>
          
          <GameOver
            isVisible={gameOverState.isVisible}
            title={gameOverState.title}
            message={gameOverState.message}
            onRestart={() => startNewGame()}
          />
        </div>

        {/* Game Instructions */}
        <div className="bg-info-bg p-5 rounded-lg mb-5">
          <h3 className="mb-4 text-text-primary">Game Instructions:</h3>
          <ul className="list-none p-0">
            <li className="mb-2 pl-5 relative before:content-['▶'] before:absolute before:left-0 before:text-button-bg">
              Use arrow keys (↑↓←→) to move tiles
            </li>
            <li className="mb-2 pl-5 relative before:content-['▶'] before:absolute before:left-0 before:text-button-bg">
              Tiles with the same number merge when they touch
            </li>
            <li className="mb-2 pl-5 relative before:content-['▶'] before:absolute before:left-0 before:text-button-bg">
              Reach 2048 to win!
            </li>
            <li className="mb-2 pl-5 relative before:content-['▶'] before:absolute before:left-0 before:text-button-bg">
              Game ends when no moves are possible
            </li>
          </ul>
        </div>

        {/* Footer */}
        <footer className="text-center text-sm text-gray-500">
          <p>Built with React and Tailwind CSS following functional programming principles</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
