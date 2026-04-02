import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { getSquareConfig, BoardSquare } from '../data/board-data';

export type PlayerColor = 'red' | 'blue' | 'green' | 'yellow';

export interface Player {
  id: string;
  name: string;
  color: PlayerColor;
  position: number;
  score: number;
}

export type GameStatus = 'setup' | 'playing' | 'rolling' | 'animating' | 'event' | 'finished';

interface GameState {
  players: Player[];
  currentPlayerIndex: number;
  status: GameStatus;
  diceValue: number;
  currentEvent: BoardSquare | null;
  lastMoveDesc: string | null;
  addPlayer: (name: string, color: PlayerColor) => void;
  removePlayer: (id: string) => void;
  startGame: () => void;
  rollDice: () => void;
  resolveEvent: () => void;
  resetGame: () => void;
}

const GameContext = createContext<GameState | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [players, setPlayers] = useState<Player[]>([]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [status, setStatus] = useState<GameStatus>('setup');
  const [diceValue, setDiceValue] = useState(1);
  const [currentEvent, setCurrentEvent] = useState<BoardSquare | null>(null);
  const [lastMoveDesc, setLastMoveDesc] = useState<string | null>(null);

  const addPlayer = useCallback((name: string, color: PlayerColor) => {
    if (players.length >= 4) return;
    setPlayers(prev => [
      ...prev,
      { id: `p-${Date.now()}`, name, color, position: 1, score: 0 }
    ]);
  }, [players]);

  const removePlayer = useCallback((id: string) => {
    setPlayers(prev => prev.filter(p => p.id !== id));
  }, []);

  const startGame = useCallback(() => {
    if (players.length === 0) return;
    setStatus('playing');
    setCurrentPlayerIndex(0);
    setLastMoveDesc("Game started! First player's turn.");
    setPlayers(prev => prev.map(p => ({ ...p, position: 1, score: 0 })));
  }, [players]);

  const advanceTurn = useCallback((finalPlayers: Player[]) => {
    // Check if anyone won
    const winner = finalPlayers.find(p => p.position >= 60);
    if (winner) {
      setStatus('finished');
      return;
    }
    setCurrentPlayerIndex(prev => (prev + 1) % finalPlayers.length);
    setStatus('playing');
  }, []);

  const rollDice = useCallback(() => {
    if (status !== 'playing') return;
    
    setStatus('rolling');
    const roll = Math.floor(Math.random() * 6) + 1;
    setDiceValue(roll);

    const activePlayer = players[currentPlayerIndex];
    setLastMoveDesc(`${activePlayer.name} rolled a ${roll}!`);

    // Wait for dice animation
    setTimeout(() => {
      setStatus('animating');
      let targetPos = Math.min(60, Math.max(1, activePlayer.position + roll));
      
      let nextPlayers = [...players];
      nextPlayers[currentPlayerIndex] = {
        ...activePlayer,
        position: targetPos
      };
      
      setPlayers(nextPlayers);

      // Wait for layout animation to finish moving the token
      setTimeout(() => {
        const sq = getSquareConfig(targetPos);
        if (sq.type === 'reward' || sq.type === 'penalty') {
          setCurrentEvent(sq);
          setStatus('event');
        } else {
          advanceTurn(nextPlayers);
        }
      }, 700);

    }, 1000);
  }, [status, players, currentPlayerIndex, advanceTurn]);

  const resolveEvent = useCallback(() => {
    if (!currentEvent || status !== 'event') return;

    setStatus('animating');
    const activePlayer = players[currentPlayerIndex];
    
    const moveAmount = currentEvent.move || 0;
    const pointsDelta = currentEvent.points || 0;
    
    let targetPos = Math.min(60, Math.max(1, activePlayer.position + moveAmount));
    let newScore = Math.max(0, activePlayer.score + pointsDelta);

    let nextPlayers = [...players];
    nextPlayers[currentPlayerIndex] = {
      ...activePlayer,
      position: targetPos,
      score: newScore
    };

    setPlayers(nextPlayers);
    setLastMoveDesc(`${activePlayer.name} ${pointsDelta > 0 ? 'gained' : 'lost'} ${Math.abs(pointsDelta)} pts and moved ${Math.abs(moveAmount)} spaces.`);
    setCurrentEvent(null);

    // Wait for secondary move animation
    setTimeout(() => {
      advanceTurn(nextPlayers);
    }, 700);

  }, [currentEvent, status, players, currentPlayerIndex, advanceTurn]);

  const resetGame = useCallback(() => {
    setPlayers([]);
    setStatus('setup');
    setCurrentPlayerIndex(0);
    setLastMoveDesc(null);
    setCurrentEvent(null);
  }, []);

  return (
    <GameContext.Provider value={{
      players,
      currentPlayerIndex,
      status,
      diceValue,
      currentEvent,
      lastMoveDesc,
      addPlayer,
      removePlayer,
      startGame,
      rollDice,
      resolveEvent,
      resetGame
    }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
