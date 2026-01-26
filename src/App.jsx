import { useState } from 'react'
import Header from './components/Header'
import Main from './components/Main'
import "./styles/layout.css"

function App() {

  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  return (
    <>
      <Header score={score} highScore={highScore} />
      <Main handlers={{ setScore, setHighScore }} />   
    </>
  )
}

export default App
