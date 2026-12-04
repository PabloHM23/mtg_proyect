import { useState } from 'react'
import './App.css'

function App() {
  const [life, setLife] = useState([20, 20])

  function changeLife(player: number, amount: number) {
    setLife((currentLife) =>
      currentLife.map((points, index) =>
        index === player ? points + amount : points,
      ),
    )
  }

  function resetLife() {
    if (window.confirm('¿Quieres reiniciar?')) {
      setLife([20, 20])
    }
  }

  return (
    <main className="app">
      <header className="header">
        <p className="eyebrow">VIDA</p>
        <h1>Magic: The Gathering</h1>
        <p className="subtitle">Una partida, dos jugadores.</p>
      </header>

      <section className="players" aria-label="Puntos de vida">
        {life.map((points, player) => (
          <article className="player-card" key={player}>
            <p className="player-label">JUGADOR {player + 1}</p>
            <p className="life-total" aria-live="polite">{points}</p>
            <p className="life-label">puntos de vida</p>
            <div className="buttons">
              <button className="life-button decrease" onClick={() => changeLife(player, -1)} aria-label={`Quitar un punto de vida al jugador ${player + 1}`}
              >−</button>
              <button className="life-button increase" onClick={() => changeLife(player, 1)} aria-label={`Agregar un punto de vida al jugador ${player + 1}`}
              >+</button>
            </div>
          </article>
        ))}
      </section>

      <button className="reset-button" onClick={resetLife}>
        Reiniciar partida
      </button>
    </main>
  )
}

export default App
