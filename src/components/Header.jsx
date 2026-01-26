import "../styles/header.css";

export default function Header({ score, highScore }) {
    return (
        <header>
            <div className="header">
                <div className="title-container">
                    <h1>Memory Card Game</h1>
                    <h2>Don't click the same card twice!</h2>
                </div>
                <div className="score-board">
                    <p>Score: {score}</p>
                    <p>High Score: {highScore}</p>
                </div>
            </div>
        </header>
    )
}