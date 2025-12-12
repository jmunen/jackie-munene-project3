import { useState, useEffect } from "react";
import "./ScoresPage.css";

function ScoresPage() {
    const [scores, setScores] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchScores();
    }, []);

    const fetchScores = async () => {
        try {
            const response = await fetch('/api/highscore');
            const data = await response.json();
            setScores(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching scores:', error);
            setLoading(false);
        }
    };

    if (loading) return <div className="scores-page"><p>Loading...</p></div>;

    return (
        <div className="scores-page">
            <header className="page-header">
                <h1 className="heading">High Scores</h1>
                <p className="subhead">Top Sudoku players</p>
            </header>

            <main>
                <section className="card container">
                    {scores.length === 0 ? (
                        <p>No scores yet. Be the first to complete a game!</p>
                    ): (
                        <table className="scores-table">
                            <thead>
                                <tr>
                                    <th>Rank</th>
                                    <th>Player</th>
                                    <th>Wins</th>
                                </tr>
                            </thead>
                            <tbody>
                                {scores.map((score, index) => (
                                    <tr key={score._id}>
                                        <td>{index + 1}</td>
                                        <td>{score.username}</td>
                                        <td>{score.wins}</td>
                                    </tr>

                                ))}
                            </tbody>
                        </table>
                
                    )}
                </section>
            </main>

        </div>
    );
}

export default ScoresPage;
