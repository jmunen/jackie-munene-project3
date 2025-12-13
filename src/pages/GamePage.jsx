import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import './GamePage.css';

function GamePage(){
    const { id } = useParams();
    const [game, setGame] = useState(null);
    const [board, setBoard] = useState([]);
    const [loading, setLoading] = useState(true);
    const [gameStatus, setGameStatus] = useState('playing');
    const [timer, setTimer] = useState(0);

    useEffect(() => {
        fetchGame();
    }, [id]);

    useEffect(() => {
        let interval = null;
        if (gameStatus === 'playing') {
            interval = setInterval(() => {
                setTimer(prev => prev + 1);
            }, 1000);
        }
        return () => {
            if(interval) clearInterval(interval);
        };
    }, [gameStatus]);

    const fetchGame = async () => {
        try {
            const response = await fetch(`/api/sudoku/${id}`);
            const data = await response.json();

            const flatBoard = Array.isArray(data.board[0]) ? data.board.flat() : data.board;
            const flatSolution = Array.isArray(data.solution[0]) ? data.solution.flat() : data.solution;

            //If a currentBoard exists, load it, otherwise use original
            let flatCurrentBoard = flatBoard;
            if(data.currentBoard && data.currentBoard.length > 0) {
                flatCurrentBoard = Array.isArray(data.currentBoard[0])
                    ? data.currentBoard.flat()
                    : data.currentBoard;
            }

            setGame({
                ...data,
                board: flatBoard,
                solution: flatSolution
            });
            setBoard([...flatCurrentBoard]);
            setLoading(false);
            setGameStatus('playing');
        } catch (error) {
            console.error(`Error fetching game:`, error);
            setLoading(false);
        }
    };

    const saveProgress = async (newBoard) => {
        try {
            await fetch(`/api/sudoku/${id}`,{
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ currentBoard: [newBoard] })
            });
        } catch (error) {
            console.error('Error saving progress:', error);
        }
    };

    const isValidPlacement = (boardToCheck, index, value, gridSize) => {
        if (value === 0)return true;

        const row = Math.floor(index / gridSize);
        const col = index % gridSize;

        for(let i = 0; i < gridSize; i++) {
            if(i !== col && boardToCheck[row * gridSize + i] === value){
                return false;
            }
        }

        for (let i = 0; i < gridSize; i++){
            if(i !== row && boardToCheck[i * gridSize + col] === value){
                return false;
            }
        }

        const boxRows = gridSize === 6 ? 2 : 3;
        const boxCols = gridSize === 6 ? 3 : 3;
        const boxRowStart = Math.floor(row / boxRows) * boxRows;
        const boxColStart = Math.floor(col / boxCols) * boxCols;

        for (let r = boxRowStart; r < boxRowStart + boxRows; r++) {
            for (let c = boxColStart; c < boxColStart + boxCols; c++){
                const boxIndex = r * gridSize + c;
                if(boxIndex !== index && boardToCheck[boxIndex] === value){
                    return false;
                }
            }
        }
        return true;
    };

    const checkWin = (currentBoard, gridSize) => {
        if(currentBoard.includes(0)) return false;

        for(let i = 0; i < currentBoard.length; i++) {
            if(!isValidPlacement(currentBoard, i, currentBoard[i], gridSize)){
                return false;
            }
        }
        return true;
    };

    const handleCellChange = (index, value) => {
        if (game.board[index] !== 0) return;

        const gridSize = game.difficulty === 'EASY' ? 6 : 9;

        if(value !== '' && (isNaN(value) || value < 1 || value > gridSize)) return;

        const newBoard = [...board];
        newBoard[index] = value === '' ? 0 : parseInt(value);
        setBoard(newBoard);

        saveProgress(newBoard);

        if(checkWin(newBoard, gridSize)) {
            setGameStatus('won');
            recordWin();
        }
    };

    const recordWin = async () => {
        try {
            await fetch('/api/highscore', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: 'player1', gameId: id })
            });
        } catch (error) {
            console.error('Error recording win', error);
        }

    };

    const resetGame = () => {
        setBoard([...game.board]);
        setTimer(0);
        setGameStatus('playing');

        saveProgress(game.board);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2,'0')}:${secs.toString().padStart(2, '0')}`;
    };

    if(loading) return <div className="game-page">Loading...</div>;
    if(!game) return <div className="game-page">Game not found</div>;

    const gridSize = game.difficulty === 'EASY' ? 6 : 9;
    const difficultyClass = game.difficulty === 'EASY' ? 'easy' : 'normal';

    return (
        <div className={`game-page ${difficultyClass}`}>
            <header className="game-header">
                <h1 className="game-title">{game.name}</h1>
            </header>

            <div className="hud">
                <div className="timer">{formatTime(timer)}</div>
            </div>

            <div className={`board ${difficultyClass}`} role="grid">
                {board.map((value, index) => (
                    <input
                        key={index}
                        className={`cell ${game.board[index] !== 0 ? 'prefilled' : ''} ${value !== 0 && !isValidPlacement(board, index, value, gridSize) ? 'invalid' : ''}`}
                        type="text"
                        maxLength="1"
                        value={value === 0 ? '' : value}
                        readOnly={game.board[index] !== 0}
                        onChange={(e) => handleCellChange(index, e.target.value)}
                        aria-label={`row ${Math.floor(index / gridSize) + 1} col ${(index % gridSize) + 1}`}
                    />
                ))}
            </div>

            <div className="game-actions">
                <button className="btn btn-reset" onClick={resetGame}>Reset</button>
                <Link to="/games" className="btn btn-back">Back to Games</Link>
            </div>

            {gameStatus === 'won' && (
                <div className="win-message">
                    Congratulations! You solved it in {formatTime(timer)}
                </div>
            )}
        </div>
    );
}

export default GamePage;