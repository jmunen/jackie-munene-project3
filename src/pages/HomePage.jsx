import React from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";

function HomePage(){
    return (
        <div className="home-page">
            <header className="page-header">
                <h1 className="brand">Sudoku</h1>
                <p className="tagline">Pencil-friendly. No guesswork. All logic</p>
            
            </header>

            <main>
                <section className="card hero">
                    <div className="hero-copy">
                        <h2 className="hero-title">Pick a board and play</h2>
                        <p className="hero-text">
                            New to Sudoku? Start with <strong>Easy</strong><br />
                            Feeling bold? Try <strong>Normal</strong><br />
                            Track your <Link to="/scores">high scores</Link> and read the <Link to="/rules">rules</Link> anytime.
                        </p>
                        <div className="hero-actions">
                            <Link className="btn btn-primary" to="/games">Play Now</Link>
                            <Link className="btn btn-secondary" to="/rules">View Rules</Link>
                        </div>
                    </div>
                </section>
            </main>
            <footer className="site-footer">
                <small>Made by <a href="https://github.com/jmunen" target="_blank" rel="noopener">Jackie Munene</a></small>
            </footer>
        </div>
    );
}

export default HomePage;