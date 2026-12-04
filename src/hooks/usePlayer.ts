import { useState } from 'react';

const DEFAULT_COUNTER = 20;

const usePlayer = () => {
    const [counter, setCounter] = useState(DEFAULT_COUNTER);
    const incrementCounter = () => {
        setCounter((prevCounter) => prevCounter + 1);
  };
    const decrementCounter = () => {
        setCounter((prevCounter) => {
            if (prevCounter <= 0) {
                return 0;
            }
            return prevCounter - 1;
        });
    };

    const resetCounter = () => {
        setCounter(DEFAULT_COUNTER);
    };

    return {
    counter,
    incrementCounter,
    decrementCounter,
    resetCounter,
  };
};

export default usePlayer;