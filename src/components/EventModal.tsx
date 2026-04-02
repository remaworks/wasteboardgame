import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '@/store/game-store';
import { FUN_FACTS } from '@/data/board-data';

export function EventModal() {
  const { currentEvent, status, resolveEvent } = useGame();
  
  // Pick a random fun fact to display
  const randomFact = React.useMemo(() => {
    return FUN_FACTS[Math.floor(Math.random() * FUN_FACTS.length)];
  }, [currentEvent]);

  if (!currentEvent || status !== 'event') return null;

  const isReward = currentEvent.type === 'reward';
  const colorClass = isReward 
    ? 'bg-gradient-to-br from-green-400 to-green-600 border-green-300'
    : 'bg-gradient-to-br from-red-400 to-red-600 border-red-300';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ scale: 0.8, y: 50, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 20, opacity: 0 }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          className={`
            relative z-10 w-full max-w-md p-8 rounded-3xl shadow-2xl border-4
            text-white text-center flex flex-col items-center gap-6
            ${colorClass}
          `}
        >
          <div className="text-7xl bg-white/20 p-6 rounded-full shadow-inner backdrop-blur-md">
            {currentEvent.icon}
          </div>
          
          <h2 className="text-3xl font-display font-bold leading-tight drop-shadow-md">
            {currentEvent.message}
          </h2>
          
          <div className="flex gap-4">
            <div className="bg-white/20 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/30">
              <span className="block text-sm uppercase tracking-wider font-bold opacity-90">Points</span>
              <span className="text-2xl font-bold">{currentEvent.points! > 0 ? '+' : ''}{currentEvent.points}</span>
            </div>
            <div className="bg-white/20 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/30">
              <span className="block text-sm uppercase tracking-wider font-bold opacity-90">Move</span>
              <span className="text-2xl font-bold">{currentEvent.move! > 0 ? 'Forward ' : 'Back '}{Math.abs(currentEvent.move!)}</span>
            </div>
          </div>
          
          <div className="bg-black/20 p-4 rounded-xl mt-2 w-full text-left border-l-4 border-white/50">
            <p className="text-sm font-bold opacity-80 uppercase tracking-wider mb-1">Did you know?</p>
            <p className="text-sm italic">{randomFact}</p>
          </div>
          
          <button
            onClick={resolveEvent}
            className="
              mt-2 w-full py-4 rounded-xl font-display font-bold text-xl
              bg-white text-foreground shadow-[0_4px_0_rgba(0,0,0,0.2)]
              hover:translate-y-1 hover:shadow-[0_0px_0_rgba(0,0,0,0.2)]
              active:translate-y-1 active:shadow-none
              transition-all duration-100
            "
          >
            Got it! 👍
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
