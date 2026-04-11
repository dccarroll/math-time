import type { GameState, TableProgress } from '../types/game';
import { TABLE_NUMBERS } from '../constants/tables';

function createTableProgress(unlocked: boolean): TableProgress {
  return {
    unlocked,
    completed: false,
    bestScore: 0,
    bestStreak: 0,
    timesPlayed: 0,
    perfectRounds: 0,
  };
}

export function createInitialState(): GameState {
  const tables: Record<number, TableProgress> = {};
  for (const n of TABLE_NUMBERS) {
    tables[n] = createTableProgress(n <= 2);
  }

  return {
    version: 1,
    coins: 0,
    totalCoinsEarned: 0,
    extraLives: 0,
    tables,
    ownedPets: [],
    activePet: null,
    ownedThemes: ['rainbow'],
    activeTheme: 'rainbow',
    currentScreen: 'title',
    activeQuiz: null,
    totalQuestionsAnswered: 0,
    totalCorrectAnswers: 0,
    bestStreak: 0,
  };
}
