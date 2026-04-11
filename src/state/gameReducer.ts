import type { GameState, Question, Screen, ActiveQuiz } from '../types/game';
import { shuffle } from '../utils/shuffle';
import { getSpeedTier } from '../utils/speedTier';
import { BASE_LIVES, PERFECT_ROUND_BONUS, RAINBOW_REVIEW_PERFECT_BONUS, FLAT_COINS_PER_CORRECT } from '../constants/coins';
import { QUESTIONS_PER_TABLE, TABLE_UNLOCK_COSTS } from '../constants/tables';
import { createInitialState } from './initialState';

export type GameAction =
  | { type: 'NAVIGATE'; screen: Screen }
  | { type: 'START_QUIZ'; tableNumber: number }
  | { type: 'START_RAINBOW_REVIEW'; completedTables: number[] }
  | { type: 'SUBMIT_ANSWER'; userAnswer: number; timeMs: number }
  | { type: 'NEXT_QUESTION' }
  | { type: 'FINISH_QUIZ' }
  | { type: 'UNLOCK_TABLE'; tableNumber: number }
  | { type: 'BUY_LIVES'; amount: number; cost: number }
  | { type: 'BUY_PET'; petId: string; cost: number }
  | { type: 'SET_ACTIVE_PET'; petId: string | null }
  | { type: 'BUY_THEME'; themeId: string; cost: number }
  | { type: 'SET_THEME'; themeId: string }
  | { type: 'REFUND_PET'; petId: string; refund: number }
  | { type: 'REFUND_THEME'; themeId: string; refund: number }
  | { type: 'RESET_GAME' }
  | { type: 'RESTORE_STATE'; state: GameState };

function generateQuestions(tableNumber: number): Question[] {
  const questions: Question[] = [];
  for (let b = 1; b <= QUESTIONS_PER_TABLE; b++) {
    questions.push({ a: tableNumber, b, answer: tableNumber * b });
  }
  return shuffle(questions);
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'NAVIGATE':
      return { ...state, currentScreen: action.screen };

    case 'START_QUIZ': {
      const questions = generateQuestions(action.tableNumber);
      const maxLives = BASE_LIVES + state.extraLives;
      const alreadyCompleted = state.tables[action.tableNumber]?.completed ?? false;
      const quiz: ActiveQuiz = {
        tableNumber: action.tableNumber,
        isRainbowReview: false,
        hasSpeedBonus: alreadyCompleted,
        questions,
        currentIndex: 0,
        lives: maxLives,
        maxLives,
        results: [],
        coinsEarned: 0,
        streak: 0,
        bestStreakThisRound: 0,
        startedAt: Date.now(),
      };
      return {
        ...state,
        currentScreen: 'quiz',
        activeQuiz: quiz,
        extraLives: 0,
      };
    }

    case 'START_RAINBOW_REVIEW': {
      // Pick 12 random questions from completed tables
      const pool: Question[] = [];
      for (const t of action.completedTables) {
        for (let b = 1; b <= QUESTIONS_PER_TABLE; b++) {
          pool.push({ a: t, b, answer: t * b });
        }
      }
      const questions = shuffle(pool).slice(0, QUESTIONS_PER_TABLE);
      const maxLives = BASE_LIVES + state.extraLives;
      const quiz: ActiveQuiz = {
        tableNumber: 0,
        isRainbowReview: true,
        hasSpeedBonus: true,
        questions,
        currentIndex: 0,
        lives: maxLives,
        maxLives,
        results: [],
        coinsEarned: 0,
        streak: 0,
        bestStreakThisRound: 0,
        startedAt: Date.now(),
      };
      return {
        ...state,
        currentScreen: 'quiz',
        activeQuiz: quiz,
        extraLives: 0,
      };
    }

    case 'SUBMIT_ANSWER': {
      if (!state.activeQuiz) return state;
      const quiz = state.activeQuiz;
      const question = quiz.questions[quiz.currentIndex];
      const correct = action.userAnswer === question.answer;

      const speedTier = getSpeedTier(action.timeMs);
      const coinsAwarded = correct
        ? (quiz.hasSpeedBonus ? speedTier.coins : FLAT_COINS_PER_CORRECT)
        : 0;

      const newStreak = correct ? quiz.streak + 1 : 0;
      const bestStreakThisRound = Math.max(quiz.bestStreakThisRound, newStreak);

      const result = {
        question,
        userAnswer: action.userAnswer,
        correct,
        timeMs: action.timeMs,
        coinsAwarded,
      };

      const newQuiz: ActiveQuiz = {
        ...quiz,
        lives: correct ? quiz.lives : quiz.lives - 1,
        results: [...quiz.results, result],
        coinsEarned: quiz.coinsEarned + coinsAwarded,
        streak: newStreak,
        bestStreakThisRound,
      };

      return {
        ...state,
        activeQuiz: newQuiz,
        totalQuestionsAnswered: state.totalQuestionsAnswered + 1,
        totalCorrectAnswers: state.totalCorrectAnswers + (correct ? 1 : 0),
        bestStreak: Math.max(state.bestStreak, newStreak),
      };
    }

    case 'NEXT_QUESTION': {
      if (!state.activeQuiz) return state;
      const quiz = state.activeQuiz;
      const nextIndex = quiz.currentIndex + 1;

      // Check if quiz is over (no lives or all questions done)
      if (quiz.lives <= 0 || nextIndex >= quiz.questions.length) {
        return { ...state, activeQuiz: { ...quiz, currentIndex: nextIndex } };
      }

      return {
        ...state,
        activeQuiz: { ...quiz, currentIndex: nextIndex },
      };
    }

    case 'FINISH_QUIZ': {
      if (!state.activeQuiz) return state;
      const quiz = state.activeQuiz;
      const correctCount = quiz.results.filter(r => r.correct).length;
      const isPerfect = correctCount === QUESTIONS_PER_TABLE && quiz.lives === quiz.maxLives;

      if (quiz.isRainbowReview) {
        // Rainbow review: bigger bonus for 12/12, no table progress update
        const allCorrect = correctCount === QUESTIONS_PER_TABLE;
        const bonus = isPerfect ? RAINBOW_REVIEW_PERFECT_BONUS : allCorrect ? PERFECT_ROUND_BONUS : 0;
        const totalCoins = quiz.coinsEarned + bonus;
        return {
          ...state,
          coins: state.coins + totalCoins,
          totalCoinsEarned: state.totalCoinsEarned + totalCoins,
          currentScreen: 'results',
        };
      }

      const totalCoins = quiz.coinsEarned + (isPerfect ? PERFECT_ROUND_BONUS : 0);
      const completed = correctCount === QUESTIONS_PER_TABLE;

      const tableProgress = { ...state.tables[quiz.tableNumber] };
      tableProgress.timesPlayed += 1;
      tableProgress.bestScore = Math.max(tableProgress.bestScore, correctCount);
      tableProgress.bestStreak = Math.max(tableProgress.bestStreak, quiz.bestStreakThisRound);
      if (completed) tableProgress.completed = true;
      if (isPerfect) tableProgress.perfectRounds += 1;

      return {
        ...state,
        coins: state.coins + totalCoins,
        totalCoinsEarned: state.totalCoinsEarned + totalCoins,
        tables: { ...state.tables, [quiz.tableNumber]: tableProgress },
        currentScreen: 'results',
      };
    }

    case 'UNLOCK_TABLE': {
      const cost = TABLE_UNLOCK_COSTS[action.tableNumber];
      if (state.coins < cost) return state;
      if (state.tables[action.tableNumber]?.unlocked) return state;

      const table = { ...state.tables[action.tableNumber], unlocked: true };
      return {
        ...state,
        coins: state.coins - cost,
        tables: { ...state.tables, [action.tableNumber]: table },
      };
    }

    case 'BUY_LIVES': {
      if (state.coins < action.cost) return state;
      return {
        ...state,
        coins: state.coins - action.cost,
        extraLives: state.extraLives + action.amount,
      };
    }

    case 'BUY_PET': {
      if (state.coins < action.cost) return state;
      if (state.ownedPets.includes(action.petId)) return state;
      return {
        ...state,
        coins: state.coins - action.cost,
        ownedPets: [...state.ownedPets, action.petId],
        activePet: action.petId,
      };
    }

    case 'SET_ACTIVE_PET':
      return { ...state, activePet: action.petId };

    case 'BUY_THEME': {
      if (state.coins < action.cost) return state;
      if (state.ownedThemes.includes(action.themeId)) return state;
      return {
        ...state,
        coins: state.coins - action.cost,
        ownedThemes: [...state.ownedThemes, action.themeId],
        activeTheme: action.themeId,
      };
    }

    case 'SET_THEME':
      return { ...state, activeTheme: action.themeId };

    case 'REFUND_PET': {
      if (!state.ownedPets.includes(action.petId)) return state;
      const newPets = state.ownedPets.filter(id => id !== action.petId);
      return {
        ...state,
        coins: state.coins + action.refund,
        ownedPets: newPets,
        activePet: state.activePet === action.petId ? null : state.activePet,
      };
    }

    case 'REFUND_THEME': {
      if (!state.ownedThemes.includes(action.themeId)) return state;
      if (action.themeId === 'rainbow') return state; // can't refund the default
      return {
        ...state,
        coins: state.coins + action.refund,
        ownedThemes: state.ownedThemes.filter(id => id !== action.themeId),
        activeTheme: state.activeTheme === action.themeId ? 'rainbow' : state.activeTheme,
      };
    }

    case 'RESET_GAME':
      return createInitialState();

    case 'RESTORE_STATE':
      return { ...action.state, currentScreen: 'levelSelect', activeQuiz: null };

    default:
      return state;
  }
}
