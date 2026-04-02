import React, { useEffect } from 'react';
import { useLocation } from 'wouter';
import { useGame } from '@/store/game-store';
import { Board } from '@/components/Board';
import { ScorePanel } from '@/components/ScorePanel';
import { Dice } from '@/components/Dice';
import { EventModal } from '@/components/EventModal';

export default function Game() {
  const [, setLocation] = useLocation();
  const { status, players } = useGame();

  useEffect(() => {
    if (status === 'setup' || players.length === 0) {
      setLocation('/');
    } else if (status === 'finished') {
      setLocation('/results');
    }
  }, [status, players, setLocation]);

  if (status === 'setup' || players.length === 0) return null;

  return (
    <div className="min-h-screen w-full bg-background p-4 sm:p-6 lg:p-8 flex items-center justify-center">
      
      <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-6 lg:gap-8 items-start justify-center">
        
        {/* Left Side: Board & Dice */}
        <div className="flex-1 w-full flex flex-col gap-8 items-center">
          
          <div className="w-full flex items-center justify-between">
            <h1 className="text-3xl font-display font-bold text-primary drop-shadow-sm">Eco Quest 🌍</h1>
            <div className="bg-white/50 px-4 py-2 rounded-full border border-border text-sm font-bold text-muted-foreground uppercase tracking-wider backdrop-blur-sm">
              Square 60 to Win
            </div>
          </div>

          <Board />

          <div className="bg-card/50 backdrop-blur-md p-6 rounded-3xl border border-border shadow-lg">
            <Dice />
          </div>

        </div>

        {/* Right Side: Scoreboard */}
        <div className="w-full lg:w-80 h-[600px] lg:h-[800px] shrink-0 sticky top-8">
          <ScorePanel />
        </div>

      </div>

      <EventModal />

    </div>
  );
}
