import "../styles/header.css";

export default function Header({ score, highScore }) {
    return (
        <header>
            <div className="header">
                <div>
                    <h1>Memory Card Game</h1>
                    <p>Don't click the same card twice!</p>
                </div>
                <div className="score-board">
                    <p>Score: {score}</p>
                    <p>High Score: {highScore}</p>
                </div>
            </div>
        </header>
    )
}