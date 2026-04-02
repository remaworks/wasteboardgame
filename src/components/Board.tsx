import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useGame, PlayerColor } from '@/store/game-store';
import { getSquareConfig } from '@/data/board-data';

const tokenColors: Record<PlayerColor, string> = {
  red: 'bg-red-500 border-red-700 text-red-50',
  blue: 'bg-blue-500 border-blue-700 text-blue-50',
  green: 'bg-green-500 border-green-700 text-green-50',
  yellow: 'bg-yellow-400 border-yellow-600 text-yellow-950',
};

// Neutral alternating icons to fill empty squares visually
const NEUTRAL_ICONS = ['🌿', '🌍', '💚', '🍃', '🌱', '♻️', '🌎', '🌾'];

function getSquareNumber(row: number, col: number) {
  const isLeftToRight = (5 - row) % 2 === 0;
  const base = (5 - row) * 10;
  if (isLeftToRight) {
    return base + col + 1;
  } else {
    return base + 10 - col;
  }
}

export function Board() {
  const { players } = useGame();

  const gridSquares = useMemo(() => {
    const squares = [];
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 10; col++) {
        squares.push(getSquareNumber(row, col));
      }
    }
    return squares;
  }, []);

  return (
    <div className="w-full max-w-4xl relative p-2 sm:p-3 rounded-3xl shadow-2xl border-4 border-white/80"
      style={{ background: 'linear-gradient(135deg, #d4edda 0%, #c3e6cb 50%, #b8dfc5 100%)' }}
    >
      <div className="board-grid w-full">
        {gridSquares.map((num) => {
          const config = getSquareConfig(num);
          const cellPlayers = players.filter(p => p.position === num);

          // Determine styling per square type
          let bgStyle = '';
          let borderClass = 'border-stone-200';
          let numColor = 'text-stone-400';
          let icon = config.icon;

          if (config.type === 'start') {
            bgStyle = 'background: linear-gradient(135deg, #86efac, #4ade80)';
            borderClass = 'border-green-400';
            numColor = 'text-green-900';
          } else if (config.type === 'finish') {
            bgStyle = 'background: linear-gradient(135deg, #fde68a, #fbbf24)';
            borderClass = 'border-yellow-400';
            numColor = 'text-yellow-900';
          } else if (config.type === 'reward') {
            bgStyle = 'background: linear-gradient(135deg, #bbf7d0, #86efac)';
            borderClass = 'border-green-400';
            numColor = 'text-green-800';
          } else if (config.type === 'penalty') {
            bgStyle = 'background: linear-gradient(135deg, #fecaca, #f87171)';
            borderClass = 'border-red-400';
            numColor = 'text-red-900';
          } else {
            // Neutral — alternate subtle colors and use a small rotating neutral icon
            const isEven = num % 2 === 0;
            bgStyle = isEven
              ? 'background: #f0fdf4'
              : 'background: #f7fee7';
            borderClass = 'border-green-100';
            numColor = 'text-stone-400';
            icon = NEUTRAL_ICONS[num % NEUTRAL_ICONS.length];
          }

          const isSpecial = config.type !== 'neutral';

          return (
            <div
              key={`sq-${num}`}
              className={`relative flex flex-col items-center justify-between rounded-lg border-2 ${borderClass}`}
              style={{
                ...(bgStyle ? Object.fromEntries(
                  bgStyle.replace('background: ', '').includes('gradient')
                    ? [['background', bgStyle.replace('background: ', '')]]
                    : [['backgroundColor', bgStyle.replace('background: ', '')]]
                ) : {}),
                aspectRatio: '1 / 1',
                minHeight: 0,
                padding: '2px',
                boxShadow: isSpecial
                  ? '0 2px 6px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.6)'
                  : '0 1px 3px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.5)',
              }}
            >
              {/* Square number */}
              <span
                className={`font-bold leading-none ${numColor}`}
                style={{ fontSize: 'clamp(7px, 1.2vw, 11px)' }}
              >
                {num}
              </span>

              {/* Icon — scales with the cell */}
              <span
                style={{
                  fontSize: isSpecial ? 'clamp(10px, 2vw, 22px)' : 'clamp(8px, 1.4vw, 14px)',
                  lineHeight: 1,
                  opacity: isSpecial ? 0.95 : 0.4,
                  filter: isSpecial ? 'drop-shadow(0 1px 2px rgba(0,0,0,0.2))' : 'none',
                }}
              >
                {icon}
              </span>

              {/* Points badge on special squares */}
              {isSpecial && config.points !== undefined && (
                <span
                  className={`font-bold leading-none ${config.points > 0 ? 'text-green-800' : 'text-red-800'}`}
                  style={{ fontSize: 'clamp(6px, 0.9vw, 9px)' }}
                >
                  {config.points > 0 ? `+${config.points}` : config.points}
                </span>
              )}

              {/* Player tokens — sit on top */}
              {cellPlayers.length > 0 && (
                <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-0.5 z-20">
                  {cellPlayers.map(p => (
                    <motion.div
                      key={p.id}
                      layoutId={`token-${p.id}`}
                      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                      className={`rounded-full shadow-md flex items-center justify-center font-bold border-2 ${tokenColors[p.color]}`}
                      style={{
                        width: 'clamp(14px, 2.5vw, 26px)',
                        height: 'clamp(14px, 2.5vw, 26px)',
                        fontSize: 'clamp(6px, 0.9vw, 10px)',
                      }}
                    >
                      {p.name.substring(0, 1).toUpperCase()}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
