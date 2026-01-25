

export default function Header({ score, highScore }) {
    return (
        <header>
            <div>
                <h1>Memory Card Game</h1>
                <p>Don't click the same card twice!</p>
                <div>
                    <span>Score: {score}</span>
                    <span>High Score: {highScore}</span>
                </div>
            </div>
        </header>
    )
}