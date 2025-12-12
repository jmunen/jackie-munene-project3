import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './GamesList.css';

function GamesList() {
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(()=> {
        fetchGames();
    }, []);

    const fetchGames = async () => {
        try {
            const response = await fetch('/api/sudoku');
            const data = await response.json();
            setGames(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching games:', error);
            setLoading(false);
        }
    };

    const createGame = async (difficulty) => {
        try {
            const response = await fetch('/api/sudoku', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ difficulty })
            });
            const data = await response.json();
            navigate(`/game/${data.gameId}`);
        } catch (error) {
            console.error('Error creating game:', error);
        }
    };
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="games-list-page">
                <p>Loading...</p>
            </div>
        );
    }

    return (
        <div className="games-list-page">
            <header className="page-header">
                <h1 className="heading">Sudoku Games</h1>
                <p className="subhead">Create a new game or continue a previous one</p>
            </header>

            <div className="create-buttons">
                <button className="btn btn-easy" onClick={() => createGame('EASY')}>
                    Create Easy Game (6x6)
                </button>
                <button className="btn btn-normal" onClick={() => createGame('NORMAL')}>
                    Create Normal Game (9x9)
                </button>
            </div>

            <section className="games-container">
                <h2 className="section-title">Available Games</h2>
                
                {games.length === 0 ? (
                    <p className="empty-message">No games yet. Create one to get started!</p>
                ) : (
                    <div className="games-grid">
                        {games.map(game => (
                            <div key={game._id} className="game-card">
                                <Link to={`/game/${game._id}`} className="game-name">
                                    {game.name}
                                </Link>
                                <div className="game-meta">
                                    <span className={`game-difficulty ${game.difficulty.toLowerCase()}`}>
                                        {game.difficulty}
                                    </span>
                                    <span>Created by {game.createdBy}</span>
                                    <span>{formatDate(game.createdAt)}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}

export default GamesList;