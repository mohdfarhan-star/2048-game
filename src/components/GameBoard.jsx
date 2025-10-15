import React from 'react';
import Tile from './Tile';

const GameBoard = ({ gameState, newTiles, mergedTiles }) => {
  const { board, size } = gameState;

  const getBoardClasses = () => {
    const baseClasses = "bg-board-bg rounded-lg p-2.5 grid gap-2.5 mx-auto w-fit";
    
    const sizeClasses = {
      3: "grid-cols-3 grid-rows-3",
      4: "grid-cols-4 grid-rows-4", 
      5: "grid-cols-5 grid-rows-5",
      6: "grid-cols-6 grid-rows-6"
    };

    const cellSizeClasses = {
      3: "[&>*]:w-20 [&>*]:h-20",
      4: "[&>*]:w-20 [&>*]:h-20",
      5: "[&>*]:w-[70px] [&>*]:h-[70px]",
      6: "[&>*]:w-20 [&>*]:h-20"
    };

    return `${baseClasses} ${sizeClasses[size]} ${cellSizeClasses[size]}`;
  };

  const isNewTile = (row, col) => {
    return newTiles?.some(tile => tile.row === row && tile.col === col);
  };

  const isMergedTile = (row, col) => {
    return mergedTiles?.some(tile => tile.row === row && tile.col === col);
  };

  return (
    <div className="relative mb-5">
      <div className={getBoardClasses()}>
        {board.map((row, rowIndex) =>
          row.map((value, colIndex) => (
            <Tile
              key={`${rowIndex}-${colIndex}`}
              value={value}
              isNew={isNewTile(rowIndex, colIndex)}
              isMerged={isMergedTile(rowIndex, colIndex)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default GameBoard;
