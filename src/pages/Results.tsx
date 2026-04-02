import React, { useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useGame } from '@/store/game-store';
import { FUN_FACTS } from '@/data/board-data';
import { Trophy, RefreshCw, Code } from 'lucide-react';

export default function Results() {
  const [, setLocation] = useLocation();
  const { players, status, resetGame } = useGame();

  useEffect(() => {
    if (status !== 'finished') {
      setLocation('/');
      return;
    }

    // Trigger confetti explosion
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#22c55e', '#eab308', '#3b82f6']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#22c55e', '#eab308', '#3b82f6']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, [status, setLocation]);

  if (status !== 'finished') return null;

  // Sort players by score descending
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
  const winner = sortedPlayers[0];

  const getGrade = (score: number) => {
    if (score >= 300) return "Eco Hero 🌍";
    if (score >= 200) return "Eco Champion ♻️";
    if (score >= 100) return "Eco Aware 🌿";
    return "Eco Beginner 🌱";
  };

  const handlePlayAgain = () => {
    resetGame();
    setLocation('/');
  };

  const embedCode = `<iframe src="${window.location.origin}${import.meta.env.BASE_URL}" width="100%" height="800px" style="border:none; border-radius: 24px;"></iframe>`;

  // Get 3 random facts
  const facts = [...FUN_FACTS].sort(() => 0.5 - Math.random()).slice(0, 3);

  return (
    <div className="min-h-screen w-full bg-background py-12 px-4 flex flex-col items-center">
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", bounce: 0.4 }}
        className="max-w-3xl w-full bg-card rounded-3xl shadow-2xl border-4 border-border p-8 sm:p-12"
      >
        <div className="text-center mb-10">
          <div className="inline-block bg-yellow-100 p-4 rounded-full mb-4">
            <Trophy className="w-16 h-16 text-yellow-500" />
          </div>
          <h1 className="text-5xl font-display font-bold text-foreground mb-2">
            {winner.name} Wins!
          </h1>
          <p className="text-xl text-muted-foreground font-medium">
            Reached the end with {winner.score} Eco Points.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          
          {/* Leaderboard */}
          <div className="bg-muted/30 rounded-2xl p-6 border border-border">
            <h2 className="font-display font-bold text-2xl mb-4">Final Standings</h2>
            <div className="flex flex-col gap-3">
              {sortedPlayers.map((p, i) => (
                <div key={p.id} className="flex items-center justify-between bg-white p-3 rounded-xl border border-border shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-lg text-muted-foreground w-4">{i + 1}.</span>
                    <span className="font-display font-bold text-foreground text-lg">{p.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-primary text-xl block leading-none">{p.score}</span>
                    <span className="text-[10px] uppercase font-bold text-muted-foreground">{getGrade(p.score)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Eco Facts */}
          <div className="bg-primary/5 rounded-2xl p-6 border border-primary/20">
            <h2 className="font-display font-bold text-2xl mb-4 text-primary">Eco Lessons</h2>
            <ul className="flex flex-col gap-4">
              {facts.map((fact, i) => (
                <li key={i} className="text-sm font-medium text-foreground bg-white/60 p-3 rounded-lg border border-primary/10">
                  💡 {fact}
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center pt-6 border-t border-border">
          <button
            onClick={handlePlayAgain}
            className="
              flex items-center justify-center gap-2 w-full sm:w-auto
              px-8 py-4 rounded-xl font-display font-bold text-xl
              bg-primary text-primary-foreground shadow-[0_4px_0_rgb(21,128,61)]
              hover:translate-y-1 hover:shadow-[0_0px_0_rgb(21,128,61)]
              active:translate-y-1 active:shadow-none
              transition-all duration-100
            "
          >
            <RefreshCw className="w-5 h-5" />
            Play Again
          </button>
          
          <button
            onClick={() => {
              navigator.clipboard.writeText(embedCode);
              alert("Embed code copied to clipboard!");
            }}
            className="
              flex items-center justify-center gap-2 w-full sm:w-auto
              px-8 py-4 rounded-xl font-display font-bold text-xl
              bg-white text-foreground shadow-[0_4px_0_rgba(0,0,0,0.1)] border-2 border-border
              hover:translate-y-1 hover:shadow-[0_0px_0_rgba(0,0,0,0.1)]
              active:translate-y-1 active:shadow-none
              transition-all duration-100
            "
          >
            <Code className="w-5 h-5 text-muted-foreground" />
            Copy Embed Code
          </button>
        </div>

      </motion.div>
    </div>
  );
}
