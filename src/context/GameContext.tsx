'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { useRouter } from 'next/navigation';

interface GameState {
  playerName: string | null;
  attemptsLeft: number;
  wins: number;
  losses: number;
  draws: number;
}

interface GameContextType extends GameState {
  setPlayerName: (name: string) => void;
  recordResult: (result: 'win' | 'loss' | 'draw') => void;
  resetGame: () => void;
  isInitialized: boolean;
  isRoundOver: boolean;
  startNewRound: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const initialState: GameState = {
  playerName: null,
  attemptsLeft: 3,
  wins: 0,
  losses: 0,
  draws: 0,
};

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<GameState>(initialState);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isRoundOver, setIsRoundOver] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      resetGame();
      setIsInitialized(true);
    }
  }, []);

  const setPlayerName = (name: string) => {
    setState({ ...initialState, playerName: name });
  };

 const recordResult = useCallback((result: 'win' | 'loss' | 'draw') => {
    setState((prevState) => {
      let newState = { ...prevState };
      let navigateTo = '';
      let roundOver = false;

      if (result === 'win') {
        newState = { ...newState, wins: prevState.wins + 1 };
        navigateTo = '/win';
      } else {
        const newAttemptsLeft = prevState.attemptsLeft - 1;
        if (result === 'loss') {
          newState = { ...newState, losses: prevState.losses + 1, attemptsLeft: newAttemptsLeft };
        } else if (result === 'draw') {
          newState = { ...newState, draws: prevState.draws + 1, attemptsLeft: newAttemptsLeft };
        }
        
        if (newAttemptsLeft <= 0) {
          navigateTo = '/lose';
        } else {
          roundOver = true;
        }
      }

      if (navigateTo) {
        setTimeout(() => router.push(navigateTo), 2000);
      } else if (roundOver) {
        setIsRoundOver(true);
      }
      
      return newState;
    });
  }, [router]);

  const startNewRound = () => {
    setIsRoundOver(false);
  };

  const resetGame = () => {
    setState(initialState);
    setIsRoundOver(false);
    router.push('/');
  };

  const contextValue = {
    ...state,
    setPlayerName,
    recordResult,
    resetGame,
    isInitialized,
    isRoundOver,
    startNewRound,
  };

  return <GameContext.Provider value={contextValue}>{children}</GameContext.Provider>;
};

export const useGame = (): GameContextType => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
