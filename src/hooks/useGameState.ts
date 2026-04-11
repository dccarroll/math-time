import { useContext } from 'react';
import { GameContext } from '../state/GameContext';

export function useGameState() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGameState must be used within GameProvider');
  return ctx;
}
