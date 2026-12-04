import Player from './Components/player';
import usePlayers from './hooks/usePlayers';

function App() {
  const {
    players,
    increaseCounter,
    decreaseCounter,
    updatePlayerName,
    resetPlayerCounter,
    removePlayer,
    resetPlayers,
    addPlayer,
    haveTwoOrMorePlayers,
  } = usePlayers();

  const handleOnResetClick = () => {
    resetPlayerCounter();
  };

  const handleOnAddPlayerClick = () => {
    addPlayer();
  }

  const handleOnResetPlayersClick = () => {
    resetPlayers();
  }

  return(
    <main className="app">
      <header className="app-header">
        <h1>MTG Life Counter</h1>
        <div className="app-actions">
          <button className="action-button" onClick={handleOnResetClick}>Reset counters</button>
          <button className="action-button action-button-primary" onClick={handleOnAddPlayerClick}>Add player</button>
          {haveTwoOrMorePlayers ? (
            <button className="action-button" onClick={handleOnResetPlayersClick}>Reset players</button>
          ) : null}
        </div>
      </header>
      <section className="players-grid" aria-label="Players">
        {players.map((player, index) => (
          <Player
            key={player.id}
            player={player}
            onIncreaseCounter={() => increaseCounter(player)}
            onDecreaseCounter={() => decreaseCounter(player)}
            onNameChange={(name) => updatePlayerName(player.id, name)}
            onDeletePlayer={() => removePlayer(player.id)}
            playerLabel={`Player ${index + 1}`}
            showDeleteButton={haveTwoOrMorePlayers}
          />
        ))}
      </section>
    </main>
  );
}

export default App;