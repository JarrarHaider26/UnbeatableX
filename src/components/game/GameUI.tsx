'use client';

import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '../ui/separator';

interface GameUIProps {
  playerName: string;
  attemptsLeft: number;
  status: 'playing' | 'win' | 'loss' | 'draw';
  isPlayerTurn: boolean;
  onReset: () => void;
  wins: number;
  losses: number;
  draws: number;
}

export function GameUI({
  playerName,
  attemptsLeft,
  status,
  isPlayerTurn,
  onReset,
  wins,
  losses,
  draws,
}: GameUIProps) {
  const getStatusMessage = () => {
    switch (status) {
      case 'win':
        return 'Victory!';
      case 'loss':
        return 'Defeat!';
      case 'draw':
        return "It's a Draw!";
      case 'playing':
        return isPlayerTurn ? 'Your Turn' : 'AI is Thinking...';
    }
  };

  const getStatusColor = () => {
     switch (status) {
      case 'win':
        return 'bg-green-500/80 border-green-400';
      case 'loss':
        return 'bg-red-500/80 border-red-400';
      case 'draw':
        return 'bg-yellow-500/80 border-yellow-400';
      case 'playing':
        return isPlayerTurn ? 'bg-primary/80 border-primary' : 'bg-secondary border-border';
    }
  }

  return (
    <div className="flex flex-col justify-between p-6 bg-background border-r border-border">
      <div>
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-text-glow">
          UnbeatableX
        </h1>
        <Separator className="my-4" />
        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">Player</p>
            <h2 className="text-2xl font-bold text-foreground">{playerName}</h2>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Attempts Left</p>
            <p className="text-lg font-bold text-accent">{attemptsLeft}/3</p>
          </div>
           <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                    <p className="text-sm text-muted-foreground">Wins</p>
                    <p className="text-lg font-bold text-green-400">{wins}</p>
                </div>
                <div>
                    <p className="text-sm text-muted-foreground">Losses</p>
                    <p className="text-lg font-bold text-red-400">{losses}</p>
                </div>
                <div>
                    <p className="text-sm text-muted-foreground">Draws</p>
                    <p className="text-lg font-bold text-yellow-400">{draws}</p>
                </div>
            </div>
        </div>
      </div>
      
      <div className="flex flex-col items-center gap-4">
        <Badge
          className={`text-lg px-6 py-2 transition-all duration-300 ${getStatusColor()}`}
        >
          {getStatusMessage()}
        </Badge>
        <Button variant="ghost" onClick={onReset} className="w-full">
          <LogOut className="mr-2 h-4 w-4" /> Quit Game
        </Button>
      </div>
    </div>
  );
}
