import Player from './Components/player';
import usePlayer from './hooks/usePlayer';

function App() {
  const player1 = usePlayer();
  const player2 = usePlayer();
  const handleOnResetClick = () => {
    player1.resetCounter();
    player2.resetCounter();
  };
  return(
    <div>
      <button onClick={handleOnResetClick}>Reset</button>
      <Player
        counter={player1.counter}
        onincrementCounter={player1.incrementCounter}
        ondecrementCounter={player1.decrementCounter}
        playerLabel="Player 1"
      />
      <Player
        counter={player2.counter}
        onincrementCounter={player2.incrementCounter}
        ondecrementCounter={player2.decrementCounter}
        playerLabel="Player 2"
      />
    </div>
  );
}

export default App;
