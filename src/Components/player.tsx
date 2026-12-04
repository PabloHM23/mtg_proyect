import type { IPlayer} from '../hooks/usePlayers';
interface PlayerProps {
  player: IPlayer;
  onIncreaseCounter: () => void;
  onDecreaseCounter: () => void;
  onNameChange: (name: string) => void;
  onDeletePlayer?: () => void;
  playerLabel?: string;
  showDeleteButton?: boolean;
}

function Player({
  player,
  onIncreaseCounter,
  onDecreaseCounter,
  onNameChange,
  onDeletePlayer,
  playerLabel = 'Player',
  showDeleteButton = true,
}: PlayerProps) {

  return (
    <article className="player-card">
      <label className="player-name-label" htmlFor={`player-name-${player.id}`}>
        {playerLabel}
      </label>
      <input
        id={`player-name-${player.id}`}
        className="player-name-input"
        value={player.name}
        onChange={(event) => onNameChange(event.target.value)}
        maxLength={30}
      />
      <h2 className="player-counter">{player.counter}</h2>
      <div className="player-controls">
        <button className="counter-button" onClick={onDecreaseCounter} aria-label={`Decrease ${player.name}'s counter`}>-</button>
        <button className="counter-button" onClick={onIncreaseCounter} aria-label={`Increase ${player.name}'s counter`}>+</button>
      </div>
      {showDeleteButton ? (
        <button className="delete-button" onClick={onDeletePlayer}>Delete</button>
      ) : null}
    </article>
  );
}

export default Player;