interface PlayerProps {
  counter: number;
  onincrementCounter: () => void;
  ondecrementCounter: () => void;
  playerLabel?: string;
}

function Player({ counter, onincrementCounter, ondecrementCounter, playerLabel = 'Player' }: PlayerProps) {

  return (
    <div>
      <h3>{playerLabel}: {counter}</h3>
      <button onClick={ondecrementCounter}>-</button>
      <button onClick={onincrementCounter}>+</button>
    </div>
  );
}

export default Player;