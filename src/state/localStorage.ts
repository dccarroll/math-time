import type { GameState } from '../types/game';
import { createInitialState } from './initialState';

const STORAGE_KEY = 'math-time-save';
const CURRENT_VERSION = 1;

export function loadState(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();

    const parsed = JSON.parse(raw) as GameState;

    if (parsed.version !== CURRENT_VERSION) {
      return migrateState(parsed);
    }

    // Reset transient state
    parsed.activeQuiz = null;
    if (parsed.currentScreen === 'quiz' || parsed.currentScreen === 'results') {
      parsed.currentScreen = 'levelSelect';
    }

    return parsed;
  } catch {
    return createInitialState();
  }
}

function migrateState(state: GameState): GameState {
  // Future migrations go here
  // For now, just return fresh state if version mismatch
  void state;
  return createInitialState();
}

const EXPORT_PREFIX = 'mt1:';

export function exportState(state: GameState): string {
  // Strip transient fields before exporting
  const { activeQuiz: _, currentScreen: __, ...persistent } = state;
  const json = JSON.stringify(persistent);
  return EXPORT_PREFIX + btoa(json);
}

export function importState(encoded: string): GameState | null {
  try {
    if (!encoded.startsWith(EXPORT_PREFIX)) return null;
    const json = atob(encoded.slice(EXPORT_PREFIX.length));
    const parsed = JSON.parse(json) as GameState;
    if (typeof parsed.version !== 'number') return null;
    // Restore transient fields to safe defaults
    parsed.currentScreen = 'levelSelect';
    parsed.activeQuiz = null;
    return parsed;
  } catch {
    return null;
  }
}

let saveTimeout: ReturnType<typeof setTimeout> | null = null;

export function saveState(state: GameState): void {
  if (saveTimeout) clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    try {
      // Don't persist transient quiz state
      const toSave = { ...state, activeQuiz: null };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch {
      // Storage full or unavailable — silently ignore
    }
  }, 300);
}
