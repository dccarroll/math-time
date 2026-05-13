import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import type { GameState } from '../types/game';
import { createInitialState } from './initialState';

const STORAGE_KEY = 'math-time-save';
const CURRENT_VERSION = 1;
const IS_NATIVE = Capacitor.isNativePlatform();

/**
 * Parse a stored JSON string into a GameState, resetting transient fields
 * (active quiz, mid-quiz screen). Returns a fresh initial state if the
 * stored data is from a different schema version or fails to parse.
 */
function deserialize(raw: string): GameState {
  try {
    const parsed = JSON.parse(raw) as GameState;

    if (parsed.version !== CURRENT_VERSION) {
      // Future migrations go here. For now, reset.
      return createInitialState();
    }

    parsed.activeQuiz = null;
    if (parsed.currentScreen === 'quiz' || parsed.currentScreen === 'results') {
      parsed.currentScreen = 'levelSelect';
    }
    return parsed;
  } catch {
    return createInitialState();
  }
}

function serialize(state: GameState): string {
  // Strip transient quiz state before persisting
  const toSave = { ...state, activeQuiz: null };
  return JSON.stringify(toSave);
}

/**
 * Synchronous initial load — used by useReducer's initializer.
 * On web, reads from localStorage. On native iOS we cannot read
 * Preferences synchronously, so we return the initial state and
 * defer the real load to hydrateAsync().
 */
export function loadStateSync(): GameState {
  if (IS_NATIVE) {
    return createInitialState();
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? deserialize(raw) : createInitialState();
  } catch {
    return createInitialState();
  }
}

/**
 * Async hydration for native platforms. Reads from Preferences, with a
 * one-time migration from localStorage for testers whose progress is
 * still stuck in the WebView's localStorage. Returns null when there
 * is no saved state (so the caller can keep its initial state).
 */
export async function hydrateAsync(): Promise<GameState | null> {
  if (!IS_NATIVE) return null;

  try {
    const { value } = await Preferences.get({ key: STORAGE_KEY });
    if (value) {
      return deserialize(value);
    }

    // One-time migration: copy any existing localStorage save into
    // Preferences, then clear localStorage so it can't drift.
    const local = (() => {
      try {
        return localStorage.getItem(STORAGE_KEY);
      } catch {
        return null;
      }
    })();
    if (local) {
      await Preferences.set({ key: STORAGE_KEY, value: local });
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
      return deserialize(local);
    }

    return null;
  } catch {
    return null;
  }
}

let saveTimeout: ReturnType<typeof setTimeout> | null = null;

/**
 * Debounced save. Writes to Preferences on native, localStorage on web.
 * Errors (quota, sandbox, etc.) are swallowed — losing one debounce
 * tick is better than crashing mid-game.
 */
export function saveState(state: GameState): void {
  if (saveTimeout) clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    const value = serialize(state);
    if (IS_NATIVE) {
      Preferences.set({ key: STORAGE_KEY, value }).catch(() => {
        // ignore
      });
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, value);
      } catch {
        // ignore (quota / disabled)
      }
    }
  }, 300);
}

const EXPORT_PREFIX = 'mt1:';

export function exportState(state: GameState): string {
  const { activeQuiz: _, currentScreen: __, ...persistent } = state;
  void _;
  void __;
  const json = JSON.stringify(persistent);
  return EXPORT_PREFIX + btoa(json);
}

export function importState(encoded: string): GameState | null {
  try {
    if (!encoded.startsWith(EXPORT_PREFIX)) return null;
    const json = atob(encoded.slice(EXPORT_PREFIX.length));
    const parsed = JSON.parse(json) as GameState;
    if (typeof parsed.version !== 'number') return null;
    parsed.currentScreen = 'levelSelect';
    parsed.activeQuiz = null;
    return parsed;
  } catch {
    return null;
  }
}
