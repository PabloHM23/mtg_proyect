import { useState } from 'react';

export interface IPlayer {
    counter: number;
    id: string;
}
const DEFAULT_COUNTER = 20;

const DEFAULT_PLAYERS: IPlayer[] = [
    {
        id: crypto.randomUUID(),
        counter: DEFAULT_COUNTER,
    },
    {
        id: crypto.randomUUID(),
        counter: DEFAULT_COUNTER,
    }
];

const usePlayers = () => {
    const [players, setPlayers] = useState<IPlayer[]>(DEFAULT_PLAYERS);
    const addPlayer = () => {
        const newPlayer: IPlayer = {
            counter: DEFAULT_COUNTER,
            id: crypto.randomUUID(),
        };
        setPlayers(
            (prevPlayers) => [...prevPlayers, newPlayer]
        )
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
        increaseCounter,
        decreaseCounter,
        resetPlayers,
        resetPlayerCounter,
        haveTwoOrMorePlayers,
    }
};

export default usePlayers;