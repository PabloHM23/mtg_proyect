import { useState } from 'react';

export interface IPlayer {
    counter: number;
    id: string;
    name: string;
}
const DEFAULT_COUNTER = 20;

const DEFAULT_PLAYERS: IPlayer[] = [
    {
        id: crypto.randomUUID(),
        counter: DEFAULT_COUNTER,
        name: 'Player 1',
    },
    {
        id: crypto.randomUUID(),
        counter: DEFAULT_COUNTER,
        name: 'Player 2',
    }
];

const usePlayers = () => {
    const [players, setPlayers] = useState<IPlayer[]>(DEFAULT_PLAYERS);
    const addPlayer = () => {
        setPlayers((prevPlayers) => [
            ...prevPlayers,
            {
                counter: DEFAULT_COUNTER,
                id: crypto.randomUUID(),
                name: `Player ${prevPlayers.length + 1}`,
            },
        ]);
    };

    const removePlayer = (id: string) => {
        setPlayers(
            (prevPlayers) => prevPlayers.filter((player) => player.id !== id)
        );
    }

    const updateCounter = (id: string, value: number) => {
        setPlayers(
            prevPlayers => prevPlayers.map((p) => {
                if (id === p.id) {
                    return { 
                    ...p, 
                    counter: value
                    };
                }
                return p
            })
        );
    };

    const updatePlayerName = (id: string, name: string) => {
        setPlayers((prevPlayers) => prevPlayers.map((player) => (
            player.id === id ? { ...player, name } : player
        )));
    };

    const increaseCounter = (player: IPlayer) => {
        updateCounter(player.id, player.counter + 1);
    };

    const decreaseCounter = (player: IPlayer) => {
        if (player.counter <= 0) {
            return;
            updateCounter(player.id, player.counter - 1);
        }
    };
    
    const resetPlayers = () => {
        setPlayers(DEFAULT_PLAYERS);
    }

    const resetPlayerCounter = () => {
        setPlayers(
            prevPlayers => prevPlayers.map(p => ({
                ...p,
                counter: DEFAULT_COUNTER,
            }))
        );
    };

    const haveTwoOrMorePlayers = players.length >= 2;
    
    return{
        players,
        addPlayer,
        removePlayer,
        updatePlayerName,
        increaseCounter,
        decreaseCounter,
        resetPlayers,
        resetPlayerCounter,
        haveTwoOrMorePlayers,
    }
};

export default usePlayers;