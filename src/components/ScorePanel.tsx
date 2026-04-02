import React from 'react';
import { useGame, PlayerColor } from '@/store/game-store';
import { Trophy, Star, History } from 'lucide-react';
import { motion } from 'framer-motion';

const colorMap: Record<PlayerColor, string> = {
  red: 'bg-red-500 border-red-700 text-red-50',
  blue: 'bg-blue-500 border-blue-700 text-blue-50',
  green: 'bg-green-500 border-green-700 text-green-50',
  yellow: 'bg-yellow-400 border-yellow-600 text-yellow-950',
};

export function ScorePanel() {
  const { players, currentPlayerIndex, lastMoveDesc, status } = useGame();

  return (
    <div className="w-full lg:w-80 bg-card rounded-3xl p-6 shadow-xl border-4 border-border/50 flex flex-col gap-6 h-full max-h-[800px] overflow-hidden">
      
      <div className="flex items-center gap-3 border-b-2 border-border pb-4">
        <div className="bg-primary/20 p-3 rounded-xl">
          <Trophy className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="font-display font-bold text-2xl text-foreground">Scoreboard</h2>
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Race to Square 60</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 flex-1 overflow-y-auto pr-2">
        {players.map((player, index) => {
          const isActive = index === currentPlayerIndex && status !== 'finished';
          
          return (
            <motion.div 
              key={player.id}
              animate={isActive ? { scale: 1.02, x: 5 } : { scale: 1, x: 0 }}
              className={`
                relative p-4 rounded-2xl border-2 transition-colors
                ${isActive ? 'bg-primary/5 border-primary shadow-md' : 'bg-background border-border/50'}
              `}
            >
              {isActive && (
                <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-2 h-8 bg-primary rounded-r-md" />
              )}
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-inner border-b-4 ${colorMap[player.color]}`}>
                    {player.name.substring(0,2).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-display font-bold text-foreground text-lg leading-tight">{player.name}</p>
                    <p className="text-xs font-bold text-muted-foreground">Square {player.position}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center justify-end gap-1 text-secondary">
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <p className="font-display font-bold text-xl text-foreground">{player.score}</p>
                </div>
              </div>
              
              {/* Mini progress bar */}
              <div className="mt-3 h-2 w-full bg-border rounded-full overflow-hidden">
                <motion.div 
                  className={`h-full ${colorMap[player.color].split(' ')[0]}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${(player.position / 60) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="bg-muted p-5 rounded-2xl border border-border/50 mt-auto shrink-0">
        <div className="flex items-center gap-2 mb-2 text-muted-foreground">
          <History className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-wider">Activity Log</span>
        </div>
        <p className="text-sm font-medium text-foreground italic leading-relaxed">
          {lastMoveDesc || "Waiting to start..."}
        </p>
      </div>
      
    </div>
  );
}
