'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useGame } from '@/context/GameContext';
import { GameBoard2D } from '@/components/game/GameBoard2D';
import { GameUI } from '@/components/game/GameUI';
import { checkWinner, isBoardFull, PLAYER, AI, Board, getAIMove } from '@/lib/minimax';
import { useSound } from '@/hooks/useSound';
import { useToast } from '@/hooks/use-toast';

export default function GamePage() {
  const { playerName, attemptsLeft, recordResult, isInitialized, resetGame, wins, losses, draws, isRoundOver, startNewRound } = useGame();
  const router = useRouter();
  const { playPlace, playWin, playLose, playDraw } = useSound();
  const { toast } = useToast();

  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [status, setStatus] = useState<'playing' | 'win' | 'loss' | 'draw'>('playing');
  const [winningLine, setWinningLine] = useState<number[] | null>(null);

  useEffect(() => {
    if (isInitialized && !playerName) {
      router.replace('/');
    }
  }, [isInitialized, playerName, router]);
  
  useEffect(() => {
    if (isRoundOver) {
        const resetTimeout = setTimeout(() => {
            setBoard(Array(9).fill(null));
            setStatus('playing');
            setWinningLine(null);
            setIsPlayerTurn(true);
            startNewRound();
            if(attemptsLeft > 0) {
                 toast({
                    title: `Attempt ${4 - attemptsLeft} of 3`,
                    description: "Your move.",
                });
            }
        }, 2000);

        return () => clearTimeout(resetTimeout);
    }
  }, [isRoundOver, startNewRound, attemptsLeft, toast]);


  const handleWin = useCallback((winner: string, line: number[]) => {
    setWinningLine(line);
    if (winner === PLAYER) {
      setStatus('win');
      playWin();
      recordResult('win');
    } else {
      setStatus('loss');
      playLose();
      recordResult('loss');
    }
  }, [playWin, playLose, recordResult]);
  
  const handleDraw = useCallback(() => {
    setStatus('draw');
    playDraw();
    recordResult('draw');
  }, [playDraw, recordResult]);

  useEffect(() => {
    const processTurn = () => {
        if (status !== 'playing') return;

        const winnerInfo = checkWinner(board);
        if (winnerInfo) {
            handleWin(winnerInfo.winner, winnerInfo.line);
        } else if (isBoardFull(board)) {
            handleDraw();
        } else if (!isPlayerTurn) {
            // AI's turn with a delay
            setTimeout(() => {
              const bestMove = getAIMove(board, AI);

              if (bestMove !== -1 && board[bestMove] === null) {
                  const newBoard = [...board];
                  newBoard[bestMove] = AI;
                  setBoard(newBoard);
                  playPlace();
                  setIsPlayerTurn(true);
              }
            }, 500);
        }
    };
    
    processTurn();

  }, [board, isPlayerTurn, status, handleWin, handleDraw, playPlace]);


  const handleCellClick = (index: number) => {
    if (board[index] !== null || !isPlayerTurn || status !== 'playing') return;
    
    const newBoard = [...board];
    newBoard[index] = PLAYER;
    setBoard(newBoard);
    playPlace();
    setIsPlayerTurn(false);
  };
  
  if (!isInitialized || !playerName) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <main className="grid grid-cols-1 md:grid-cols-[300px_1fr] w-screen h-screen overflow-hidden">
      <GameUI
        playerName={playerName}
        attemptsLeft={attemptsLeft}
        status={status}
        isPlayerTurn={isPlayerTurn}
        onReset={resetGame}
        wins={wins}
        losses={losses}
        draws={draws}
      />
      <div className="flex items-center justify-center bg-grid-cyan/10">
        <GameBoard2D 
          board={board} 
          onCellClick={handleCellClick} 
          status={status}
          winningLine={winningLine}
        />
      </div>
    </main>
  );
}
