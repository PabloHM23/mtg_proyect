import type { IPlayer} from '../hooks/usePlayers';
interface PlayerProps {
  player: IPlayer;
  onIncreaseCounter: () => void;
  onDecreaseCounter: () => void;
  onDeletePlayer?: () => void;
  playerLabel?: string;
  showDeleteButton?: boolean;
}

function Player({
  player,
  onIncreaseCounter,
  onDecreaseCounter,
  onDeletePlayer,
  playerLabel = 'Player',
  showDeleteButton = true,
}: PlayerProps) {

  return (
    <div>
      <h3>{playerLabel}: {player.counter}</h3>
      <button onClick={onDecreaseCounter}>-</button>
      <button onClick={onIncreaseCounter}>+</button>
      {
        showDeleteButton?
          <button onClick={onDeletePlayer}>Delete</button>
         : null
      }
    </div>
  );
}

export default Player;