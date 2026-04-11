export type Screen =
  | 'title'
  | 'levelSelect'
  | 'quiz'
  | 'results'
  | 'shop';

export interface TableProgress {
  unlocked: boolean;
  completed: boolean;
  bestScore: number;       // correct answers out of 12
  bestStreak: number;
  timesPlayed: number;
  perfectRounds: number;
}

export interface ActiveQuiz {
  tableNumber: number;       // 0 = rainbow review
  isRainbowReview: boolean;
  hasSpeedBonus: boolean;    // true on replays of completed tables + rainbow review
  questions: Question[];
  currentIndex: number;
  lives: number;
  maxLives: number;
  results: AnswerResult[];
  coinsEarned: number;
  streak: number;
  bestStreakThisRound: number;
  startedAt: number;
}

export interface Question {
  a: number;  // table number
  b: number;  // multiplier (1-12)
  answer: number;
}

export interface AnswerResult {
  question: Question;
  userAnswer: number;
  correct: boolean;
  timeMs: number;
  coinsAwarded: number;
}

export interface ShopItem {
  id: string;
  name: string;
  category: 'lives' | 'pets' | 'themes' | 'tables';
  cost: number;
  description: string;
  emoji?: string;
}

export interface GameState {
  version: number;
  coins: number;
  totalCoinsEarned: number;
  extraLives: number;
  tables: Record<number, TableProgress>;
  ownedPets: string[];
  activePet: string | null;
  ownedThemes: string[];
  activeTheme: string;
  currentScreen: Screen;
  activeQuiz: ActiveQuiz | null;
  totalQuestionsAnswered: number;
  totalCorrectAnswers: number;
  bestStreak: number;
}
