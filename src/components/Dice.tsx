import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '@/store/game-store';

export function Dice() {
  const { diceValue, status, rollDice } = useGame();
  const isRolling = status === 'rolling';
  const [displayValue, setDisplayValue] = useState(diceValue);

  // Animate rapid face changes while rolling
  useEffect(() => {
    if (!isRolling) {
      setDisplayValue(diceValue);
      return;
    }
    
    const interval = setInterval(() => {
      setDisplayValue(Math.floor(Math.random() * 6) + 1);
    }, 100);
    
    return () => clearInterval(interval);
  }, [isRolling, diceValue]);

  const renderDots = (val: number) => {
    const dots = [];
    for(let i=0; i<val; i++) {
      dots.push(<div key={i} className="w-3 h-3 bg-white rounded-full shadow-inner" />);
    }
    
    let layoutClass = "grid grid-cols-3 grid-rows-3 gap-1 p-2 w-full h-full place-items-center";
    if (val === 1) layoutClass = "flex items-center justify-center w-full h-full";
    if (val === 2) layoutClass = "flex justify-between p-3 w-full h-full items-center rotate-45";
    if (val === 3) layoutClass = "flex justify-between p-2 w-full h-full items-center rotate-45";
    if (val === 4) layoutClass = "grid grid-cols-2 grid-rows-2 gap-2 p-2.5 w-full h-full place-items-center";
    if (val === 5) layoutClass = "grid grid-cols-3 grid-rows-3 p-1.5 w-full h-full place-items-center [&>*:nth-child(1)]:col-start-1 [&>*:nth-child(1)]:row-start-1 [&>*:nth-child(2)]:col-start-3 [&>*:nth-child(2)]:row-start-1 [&>*:nth-child(3)]:col-start-2 [&>*:nth-child(3)]:row-start-2 [&>*:nth-child(4)]:col-start-1 [&>*:nth-child(4)]:row-start-3 [&>*:nth-child(5)]:col-start-3 [&>*:nth-child(5)]:row-start-3";
    if (val === 6) layoutClass = "grid grid-cols-2 grid-rows-3 gap-y-1 gap-x-2 p-2 w-full h-full place-items-center";

    return <div className={layoutClass}>{dots}</div>;
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="dice-container w-24 h-24 relative">
        <motion.div 
          className="w-full h-full bg-gradient-to-br from-red-500 to-red-600 rounded-2xl dice-face cursor-pointer border-b-4 border-red-700"
          animate={isRolling ? { 
            rotateX: [0, 360, 720], 
            rotateY: [0, 180, 360],
            rotateZ: [0, 90, 180],
            scale: [1, 1.2, 1],
            y: [0, -20, 0]
          } : { 
            rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1, y: 0 
          }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
          onClick={rollDice}
          whileHover={status === 'playing' ? { scale: 1.05 } : {}}
          whileTap={status === 'playing' ? { scale: 0.95 } : {}}
        >
          {renderDots(displayValue)}
        </motion.div>
      </div>
      
      <button 
        onClick={rollDice}
        disabled={status !== 'playing'}
        className="
          px-6 py-3 rounded-xl font-display font-bold text-lg
          bg-gradient-to-b from-primary to-green-700 text-white
          shadow-[0_4px_0_rgb(21,128,61)]
          hover:translate-y-1 hover:shadow-[0_0px_0_rgb(21,128,61)]
          active:translate-y-1 active:shadow-none
          disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-[0_4px_0_rgb(21,128,61)]
          transition-all duration-100
        "
      >
        Roll Dice 🎲
      </button>
    </div>
  );
}
