'use client';

import React from 'react';
import { Board } from '@/lib/minimax';
import { useSound } from '@/hooks/useSound';

interface GameBoard2DProps {
  board: Board;
  onCellClick: (index: number) => void;
  status: 'playing' | 'win' | 'loss' | 'draw';
  winningLine: number[] | null;
}

export function GameBoard2D({ board, onCellClick, status, winningLine }: GameBoard2DProps) {
  const { playHover } = useSound();
  
  return (
    <div className="relative grid grid-cols-3 gap-2 md:gap-3 p-2 md:p-3 rounded-lg bg-black/20 border border-border shadow-2xl shadow-primary/20">
      {board.map((player, index) => (
        <Cell
          key={index}
          player={player}
          onClick={() => onCellClick(index)}
          onMouseEnter={playHover}
        />
      ))}
      {winningLine && status !== 'playing' && <WinningLine line={winningLine} />}
    </div>
  );
}

interface CellProps {
  player: string | null;
  onClick: () => void;
  onMouseEnter: () => void;
}

const Cell = ({ player, onClick, onMouseEnter }: CellProps) => {
  return (
    <div
      className="w-20 h-20 md:w-28 md:h-28 bg-background/50 rounded-lg flex items-center justify-center cursor-pointer transition-all duration-200 border-2 border-border/50 hover:border-accent hover:bg-background"
      onClick={onClick}
      onMouseEnter={onMouseEnter}
    >
      <div className="relative w-full h-full">
        {player && <Piece player={player} />}
      </div>
    </div>
  );
};

const Piece = ({ player }: { player: string }) => {
    const isX = player === 'X';
    const colorClass = isX ? 'text-primary' : 'text-accent';
    const shadowColor = isX ? 'hsl(var(--primary))' : 'hsl(var(--accent))';
  
    return (
      <svg viewBox="0 0 100 100" className={`w-full h-full filter drop-shadow-[0_0_8px_${shadowColor}] ${colorClass} transition-all duration-500`}>
        {isX ? (
          <g className="origin-center animate-scale-in" style={{ transformBox: 'fill-box' }}>
            <line x1="20" y1="20" x2="80" y2="80" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
            <line x1="80" y1="20" x2="20" y2="80" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
          </g>
        ) : (
          <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="10" fill="none" className="origin-center animate-scale-in" style={{ transformBox: 'fill-box' }} />
        )}
        <style jsx>{`
            @keyframes scale-in {
                from { transform: scale(0); }
                to { transform: scale(1); }
            }
            .animate-scale-in {
                animation: scale-in 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
            }
        `}</style>
      </svg>
    );
};

const WinningLine = ({ line }: { line: number[] }) => {
    const startCellIndex = line[0];
    const endCellIndex = line[2];
    
    const startCol = startCellIndex % 3;
    const startRow = Math.floor(startCellIndex / 3);
    const endCol = endCellIndex % 3;
    const endRow = Math.floor(endCellIndex / 3);

    const start = {
        x: startCol * 33.33 + 16.66,
        y: startRow * 33.33 + 16.66
    };
    const end = {
        x: endCol * 33.33 + 16.66,
        y: endRow * 33.33 + 16.66
    };

    return (
        <svg className="absolute top-0 left-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
            <line 
                x1={start.x} y1={start.y} 
                x2={end.x} y2={end.y}
                stroke="hsl(var(--primary))" 
                strokeWidth="5" 
                className="animate-draw-line"
                strokeDasharray="100"
                strokeDashoffset="100"
                strokeLinecap="round"
            />
             <style jsx>{`
                @keyframes draw-line {
                    to {
                        stroke-dashoffset: 0;
                    }
                }
                .animate-draw-line {
                    animation: draw-line 1s ease-out forwards;
                }
            `}</style>
        </svg>
    );
};
