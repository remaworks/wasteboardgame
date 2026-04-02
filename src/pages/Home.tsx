import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { useGame, PlayerColor } from '@/store/game-store';

const COLORS: PlayerColor[] = ['red', 'blue', 'green', 'yellow'];
const COLOR_CLASSES: Record<PlayerColor, string> = {
  red: 'bg-red-500 hover:bg-red-600 border-red-700',
  blue: 'bg-blue-500 hover:bg-blue-600 border-blue-700',
  green: 'bg-green-500 hover:bg-green-600 border-green-700',
  yellow: 'bg-yellow-400 hover:bg-yellow-500 border-yellow-600',
};

export default function Home() {
  const [, setLocation] = useLocation();
  const { players, addPlayer, removePlayer, startGame } = useGame();
  
  const [name, setName] = useState('');
  const [color, setColor] = useState<PlayerColor>('green');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || players.length >= 4) return;
    addPlayer(name.trim(), color);
    setName('');
    // Auto-select next available color
    const used = players.map(p => p.color).concat([color]);
    const nextColor = COLORS.find(c => !used.includes(c)) || COLORS[0];
    setColor(nextColor);
  };

  const handleStart = () => {
    if (players.length > 0) {
      startGame();
      setLocation('/game');
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden bg-background">
      
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 text-9xl rotate-12">🌳</div>
        <div className="absolute bottom-20 right-10 text-9xl -rotate-12">♻️</div>
        <div className="absolute top-40 right-40 text-7xl rotate-45">🌍</div>
        <div className="absolute bottom-40 left-40 text-8xl -rotate-12">☀️</div>
      </div>

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-xl bg-card rounded-3xl shadow-2xl border-4 border-border/50 p-8 sm:p-12 relative z-10"
      >
        <div className="text-center mb-8">
          <h1 className="text-5xl sm:text-6xl font-display font-bold text-primary drop-shadow-sm mb-4">
            Eco Quest
          </h1>
          <p className="text-lg font-medium text-muted-foreground">
            A wildly fun board game about saving the planet! <br/> Roll the dice, sort waste, and become an Eco Hero.
          </p>
        </div>

        <div className="bg-muted/50 rounded-2xl p-6 mb-8 border border-border">
          <h2 className="font-display font-bold text-xl mb-4 text-foreground">Add Players (1-4)</h2>
          
          <form onSubmit={handleAdd} className="flex gap-2 mb-6">
            <input 
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Player Name"
              className="flex-1 bg-white border-2 border-border rounded-xl px-4 py-3 font-medium focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              maxLength={12}
            />
            
            <div className="flex gap-1 bg-white border-2 border-border p-1.5 rounded-xl">
              {COLORS.map(c => {
                const isUsed = players.some(p => p.color === c);
                return (
                  <button
                    key={c}
                    type="button"
                    disabled={isUsed}
                    onClick={() => setColor(c)}
                    className={`
                      w-10 h-10 rounded-lg border-b-4 transition-all
                      ${COLOR_CLASSES[c]}
                      ${color === c ? 'ring-2 ring-offset-2 ring-foreground scale-110' : ''}
                      ${isUsed ? 'opacity-20 cursor-not-allowed' : 'opacity-100 cursor-pointer'}
                    `}
                  />
                );
              })}
            </div>
            
            <button 
              type="submit"
              disabled={!name.trim() || players.length >= 4}
              className="bg-primary text-primary-foreground font-bold px-6 py-3 rounded-xl shadow-[0_4px_0_rgb(21,128,61)] hover:translate-y-1 hover:shadow-none active:translate-y-1 active:shadow-none disabled:opacity-50 disabled:translate-y-0 disabled:shadow-[0_4px_0_rgb(21,128,61)] transition-all"
            >
              Add
            </button>
          </form>

          <div className="flex flex-col gap-2">
            {players.length === 0 && (
              <p className="text-center text-sm text-muted-foreground py-4 italic">No players added yet.</p>
            )}
            {players.map((p, i) => (
              <div key={p.id} className="flex items-center justify-between bg-white px-4 py-3 rounded-xl border border-border shadow-sm">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full border-b-4 ${COLOR_CLASSES[p.color]}`} />
                  <span className="font-bold text-foreground">{p.name}</span>
                </div>
                <button 
                  onClick={() => removePlayer(p.id)}
                  className="text-destructive hover:text-red-700 text-sm font-bold uppercase"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={handleStart}
          disabled={players.length === 0}
          className="
            w-full py-4 rounded-xl font-display font-bold text-2xl
            bg-gradient-to-b from-accent to-blue-600 text-white
            shadow-[0_6px_0_rgb(2,132,199)]
            hover:translate-y-1 hover:shadow-[0_2px_0_rgb(2,132,199)]
            active:translate-y-2 active:shadow-none
            disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-[0_6px_0_rgb(2,132,199)]
            transition-all duration-100
          "
        >
          {players.length === 0 ? 'Add a player to start' : "Let's Play! 🎲"}
        </button>

      </motion.div>
    </div>
  );
}
