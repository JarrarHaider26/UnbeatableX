'use client';

import { useState } from 'react';
import { PlayerNameModal } from '@/components/game/PlayerNameModal';
import { ParticleBackground } from '@/components/game/ParticleBackground';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 relative">
      <ParticleBackground />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background z-0"></div>
      <div className="relative z-10 flex flex-col items-center justify-center text-center">
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-text-glow">
          UnbeatableX
        </h1>
        <p className="mt-4 text-lg md:text-xl text-foreground/80">The 3D Tic-Tac-Toe Experience</p>
        <Button onClick={() => setIsModalOpen(true)} className="mt-8 glow-button text-lg px-8 py-6">
          Start Game
        </Button>
      </div>

      <PlayerNameModal isOpen={isModalOpen} setIsOpen={setIsModalOpen} />
    </main>
  );
}
