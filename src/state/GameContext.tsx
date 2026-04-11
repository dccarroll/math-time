import { createContext, useReducer, useEffect, type ReactNode } from 'react';
import type { GameState } from '../types/game';
import { gameReducer, type GameAction } from './gameReducer';
import { loadState, saveState, importState } from './localStorage';

interface GameContextValue {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
}

export const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, null, loadState);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#save=')) {
      const encoded = hash.slice('#save='.length);
      const restored = importState(decodeURIComponent(encoded));
      if (restored) {
        dispatch({ type: 'RESTORE_STATE', state: restored });
      }
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  useEffect(() => {
    saveState(state);
  }, [state]);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}
