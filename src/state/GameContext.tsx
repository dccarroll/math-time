import { createContext, useReducer, useEffect, useState, type ReactNode } from 'react';
import { Capacitor } from '@capacitor/core';
import type { GameState } from '../types/game';
import { gameReducer, type GameAction } from './gameReducer';
import { loadStateSync, hydrateAsync, saveState, importState } from './persistence';

interface GameContextValue {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
}

export const GameContext = createContext<GameContextValue | null>(null);

const IS_NATIVE = Capacitor.isNativePlatform();

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, null, loadStateSync);
  // On native we cannot load from Preferences synchronously, so we
  // delay rendering children until the async hydration finishes. On
  // web, loadStateSync already returned the real state.
  const [hydrated, setHydrated] = useState(!IS_NATIVE);

  // Async hydrate from native storage on first mount.
  useEffect(() => {
    if (!IS_NATIVE) return;
    let cancelled = false;
    hydrateAsync().then((loaded) => {
      if (cancelled) return;
      if (loaded) {
        dispatch({ type: 'RESTORE_STATE', state: loaded });
      }
      setHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Handle #save=… deep-link restore (web import flow).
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

  // Persist on every state change, but never before hydration completes
  // — otherwise the initial empty state would overwrite the saved one.
  useEffect(() => {
    if (!hydrated) return;
    saveState(state);
  }, [state, hydrated]);

  if (!hydrated) {
    // Match the app background so there's no flash on native launch.
    // The iOS launch screen storyboard covers most of this gap, but
    // this guarantees no flicker even if the WebView appears early.
    return <div style={{ minHeight: '100dvh', background: 'var(--bg-primary)' }} />;
  }

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}
