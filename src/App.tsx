import Player from './Components/player';
import usePlayers from './hooks/usePlayers';

function App() {
  const {
    players,
    increaseCounter,
    decreaseCounter,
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
    <div>
      <button onClick={handleOnResetClick}>Reset</button>
      <button onClick={handleOnAddPlayerClick}>Add Player</button>
      {
        haveTwoOrMorePlayers ?    
        <button onClick={handleOnResetPlayersClick}>Reset Players</button>
        : null
      }
      {
        players.map((player, index) => {
          return (
            <Player
              key={player.id}
              player={player}
              onIncreaseCounter={() => increaseCounter(player)}
              onDecreaseCounter={() => decreaseCounter(player)}
              onDeletePlayer={() => removePlayer(player.id)}
              playerLabel={`Player ${index + 1}`}
              showDeleteButton= {haveTwoOrMorePlayers}
            />
          )
        })
      }
    </div>
  );
}

export default App;