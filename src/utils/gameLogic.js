// 2048 Game Logic - Functional Programming Approach
// All functions are pure functions that don't mutate state

/**
 * Game State Management
 */
export const GameState = {
    // Create initial game state
    create: (size = 4) => ({
        board: createEmptyBoard(size),
        score: 0,
        size: size,
        gameOver: false,
        won: false,
        moved: false
    }),

    // Deep clone game state to ensure immutability
    clone: (state) => ({
        board: state.board.map(row => [...row]),
        score: state.score,
        size: state.size,
        gameOver: state.gameOver,
        won: state.won,
        moved: state.moved
    })
};

/**
 * Board Creation and Manipulation
 */
export function createEmptyBoard(size) {
    return Array(size).fill(null).map(() => Array(size).fill(0));
}

export function getEmptyPositions(board) {
    const positions = [];
    for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
            if (board[row][col] === 0) {
                positions.push({ row, col });
            }
        }
    }
    return positions;
}

export function addRandomTile(board) {
    const emptyPositions = getEmptyPositions(board);
    if (emptyPositions.length === 0) return board;

    const newBoard = board.map(row => [...row]);
    const randomPosition = emptyPositions[Math.floor(Math.random() * emptyPositions.length)];
    const value = Math.random() < 0.9 ? 2 : 4; // 90% chance for 2, 10% for 4
    
    newBoard[randomPosition.row][randomPosition.col] = value;
    return newBoard;
}

/**
 * Game Movement Logic
 */
function slideArray(arr) {
    // Remove zeros and slide elements to the left
    const filtered = arr.filter(val => val !== 0);
    const result = [...filtered, ...Array(arr.length - filtered.length).fill(0)];

    return result;
}

function mergeArray(arr) {
    let merged = [...arr];
    let score = 0;
    let hasMerged = false;

    // for (let i = 0; i < merged.length - 1; i++) {
    //     if (merged[i] !== 0 && merged[i] === merged[i + 1]) {
    //         merged[i] *= 2;
    //         merged[i + 1] = 0;
    //         score += merged[i];
    //         hasMerged = true;
    //         i++; // Skip next element to prevent chain merging
    //     }
    // }

    let prev = 0;

    while(prev < merged.length){
        if(merged[prev] !== 0){
            break;
        }
        prev++;
    }
    let curr = prev+1;
    while(curr < merged.length){

        if(merged[prev] === merged[curr]){
            merged[prev] *= 2;
            merged[curr] = 0;
            score += merged[prev];
            hasMerged = true;
            prev = curr+1;
            curr += 2;
        }

        else if(merged[curr] === 0){
            curr++;
        }
        
        else{
            prev = curr;
            curr += 1;
        }
    }

    return { array: slideArray(merged), score, hasMerged };
}

function moveLeft(board) {
    let newBoard = [];
    let totalScore = 0;
    let moved = false;

    for (let row of board) {
        const result = mergeArray(row);
        newBoard.push(result.array);
        totalScore += result.score;
        if (result.hasMerged || !arraysEqual(row, result.array)) {
            moved = true;
        }
    }

    return { board: newBoard, score: totalScore, moved };
}

function moveRight(board) {
    // Reverse each row, move left, then reverse back
    const reversedBoard = board.map(row => [...row].reverse());
    const result = moveLeft(reversedBoard);
    const finalBoard = result.board.map(row => [...row].reverse());
    
    return { board: finalBoard, score: result.score, moved: result.moved };
}

function moveUp(board) {
    // Transpose, move left, transpose back
    const transposed = transposeBoard(board);
    const result = moveLeft(transposed);
    const finalBoard = transposeBoard(result.board);
    
    return { board: finalBoard, score: result.score, moved: result.moved };
}

function moveDown(board) {
    // Transpose, move right, transpose back
    const transposed = transposeBoard(board);
    const result = moveRight(transposed);
    const finalBoard = transposeBoard(result.board);
    
    return { board: finalBoard, score: result.score, moved: result.moved };
}

function transposeBoard(board) {
    return board[0].map((_, colIndex) => board.map(row => row[colIndex]));
}

/**
 * Game State Checks
 */
export function hasWon(board) {
    return board.some(row => row.some(cell => cell >= 2048));
}

export function canMove(board) {
    // Check for empty cells
    if (getEmptyPositions(board).length > 0) return true;

    // Check for possible merges horizontally
    for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length - 1; col++) {
            if (board[row][col] === board[row][col + 1]) return true;
        }
    }

    // Check for possible merges vertically
    for (let row = 0; row < board.length - 1; row++) {
        for (let col = 0; col < board[row].length; col++) {
            if (board[row][col] === board[row + 1][col]) return true;
        }
    }

    return false;
}

export function isGameOver(board) {
    return !canMove(board);
}

/**
 * Game Actions
 */
export function makeMove(gameState, direction) {
    const state = GameState.clone(gameState);
    let moveResult;

    switch (direction) {
        case 'left':
            moveResult = moveLeft(state.board);
            break;
        case 'right':
            moveResult = moveRight(state.board);
            break;
        case 'up':
            moveResult = moveUp(state.board);
            break;
        case 'down':
            moveResult = moveDown(state.board);
            break;
        default:
            return state;
    }

    if (!moveResult.moved) {
        return state; // No valid move
    }

    // Update state with move results
    state.board = moveResult.board;
    state.score += moveResult.score;
    state.moved = true;

    // Add new tile after successful move
    state.board = addRandomTile(state.board);

    // Check win condition
    if (!state.won && hasWon(state.board)) {
        state.won = true;
    }

    // Check game over condition
    state.gameOver = isGameOver(state.board);

    return state;
}

export function initializeGame(size = 4) {
    let gameState = GameState.create(size);
    
    // Add two initial tiles
    gameState.board = addRandomTile(gameState.board);
    gameState.board = addRandomTile(gameState.board);
    
    return gameState;
}

/**
 * Utility Functions
 */
function arraysEqual(arr1, arr2) {
    if (arr1.length !== arr2.length) return false;
    return arr1.every((val, index) => val === arr2[index]);
}

export function boardsEqual(board1, board2) {
    if (board1.length !== board2.length) return false;
    return board1.every((row, index) => arraysEqual(row, board2[index]));
}

/**
 * Score Management
 */
export function getBestScore() {
    return parseInt(localStorage.getItem('2048-best-score') || '0');
}

export function setBestScore(score) {
    const currentBest = getBestScore();
    if (score > currentBest) {
        localStorage.setItem('2048-best-score', score.toString());
        return score;
    }
    return currentBest;
}

/**
 * Game State Persistence
 */
export function saveGameState(gameState) {
    localStorage.setItem('2048-game-state', JSON.stringify(gameState));
}

export function loadGameState() {
    const saved = localStorage.getItem('2048-game-state');
    if (saved) {
        try {
            return JSON.parse(saved);
        } catch (e) {
            console.warn('Failed to load saved game state:', e);
        }
    }
    return null;
}

export function clearSavedGame() {
    localStorage.removeItem('2048-game-state');
}
