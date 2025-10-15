import React from 'react';

const Tile = ({ value, isNew, isMerged }) => {
  const getTileClasses = (value) => {
    const baseClasses = "flex items-center justify-center rounded-md font-bold transition-all duration-200 ease-in-out";
    
    if (value === 0) {
      return `${baseClasses} bg-tile-empty`;
    }

    const sizeClasses = {
      2: "text-2xl",
      4: "text-2xl", 
      8: "text-2xl",
      16: "text-2xl",
      32: "text-2xl",
      64: "text-2xl",
      128: "text-xl",
      256: "text-xl",
      512: "text-xl",
      1024: "text-lg",
      2048: "text-lg"
    };

    const colorClasses = {
      2: "bg-tile-2 text-text-primary",
      4: "bg-tile-4 text-text-primary",
      8: "bg-tile-8 text-text-light",
      16: "bg-tile-16 text-text-light",
      32: "bg-tile-32 text-text-light",
      64: "bg-tile-64 text-text-light",
      128: "bg-tile-128 text-text-light",
      256: "bg-tile-256 text-text-light",
      512: "bg-tile-512 text-text-light",
      1024: "bg-tile-1024 text-text-light",
      2048: "bg-tile-2048 text-text-light shadow-lg shadow-tile-2048/50"
    };

    const sizeClass = sizeClasses[value] || "text-sm";
    const colorClass = colorClasses[value] || "bg-tile-super text-text-light";
    
    let animationClass = "";
    if (isNew) {
      animationClass = "tile-appear";
    } else if (isMerged) {
      animationClass = "tile-pop";
    }

    return `${baseClasses} ${colorClass} ${sizeClass} ${animationClass}`;
  };

  return (
    <div className={getTileClasses(value)}>
      {value > 0 && value}
    </div>
  );
};

export default Tile;
