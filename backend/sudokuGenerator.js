function isValidPlacement (board, index, value, gridSize) {
    if (value === 0) return true;

    const row = Math.floor(index / gridSize);
    const col = index % gridSize;
    //Row check
    for (let i = 0; i < gridSize; i++) {
        if (i !== col && board[row * gridSize + i] === value) {
            return false;
        }
    }

    //Column check
    for (let i = 0; i < gridSize; i++) {
        if (i !== row && board[i * gridSize + col] === value) {
            return false
        }
    }

    //Subgrid check
    const boxRows = gridSize === 6 ? 2 : 3;
    const boxCols = gridSize === 6 ? 3 : 3;
    const boxRowStart = Math.floor(row /boxRows) * boxRows;
    const boxColStart = Math.floor(col / boxCols) * boxCols;

    for(let r = boxRowStart; r < boxRowStart + boxRows; r++) {
        for (let c = boxColStart; c < boxColStart + boxCols; c++) {
            const boxIndex = r * gridSize + c;
            if (boxIndex !== index && board[boxIndex] === value) {
                return false;
            }
        }
    }
    return true;
}

//Using backtracking to solve the board
function solve(board, gridSize) {
    const emptyIndex = board.indexOf(0);

    if(emptyIndex === -1) return true;

    for(let num = 1; num <= gridSize; num++) {
        if (isValidPlacement(board, emptyIndex, num, gridSize)) {
            board[emptyIndex] = num;
            //recursively try to solve the rest
            if (solve(board, gridSize)) {
                return true;
            }
            //backtrack if the number didn't work
            board[emptyIndex] = 0;
        }
    }
    //trigger backtracking since no number worked
    return false;
}

function generateSolvedBoard(gridSize) {
    const board = new Array(gridSize * gridSize).fill(0);

    //fill with random valid numbers to start
    const numbers = [];
    for(let i = 1; i <= gridSize; i++) numbers.push(i);

    //shuffle and place some random starting numbers
    for(let i = 0; i < gridSize; i++) {
        const shuffled = [...numbers].sort(() => Math.random() - 0.5);
        const index = i * gridSize + i;
        for(const num of shuffled) {
            if (isValidPlacement(board, index, num, gridSize)) {
                board[index] = num;
                break;
            }
        }
    }

    solve(board, gridSize);
    return board;
}

function generatePuzzle(difficulty) {
    const gridSize = difficulty === 'EASY' ? 6 : 9;
    const solution = generateSolvedBoard(gridSize);
    const board = [...solution];

    //How many cells to remove
    const cellsToRemove = difficulty === 'EASY' ? 18 : 45;

    let removed = 0;
    while (removed < cellsToRemove) {
        const index = Math.floor(Math.random() * board.length);
        if(board[index] !== 0){
            board[index] = 0;
            removed++;
        }
    }
    return { board, solution, gridSize };
}
export { generatePuzzle, solve, isValidPlacement };

