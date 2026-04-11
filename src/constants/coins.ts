import type { SpeedThreshold } from '../types/quiz';

export const SPEED_THRESHOLDS: SpeedThreshold[] = [
  { tier: 'fast',     maxMs: 3000,  coins: 15, label: 'Lightning!' },
  { tier: 'medium',   maxMs: 6000,  coins: 10, label: 'Quick!' },
  { tier: 'slow',     maxMs: 12000, coins: 5,  label: 'Got it!' },
  { tier: 'verySlow', maxMs: Infinity, coins: 2, label: 'Correct!' },
];

export const PERFECT_ROUND_BONUS = 25;
export const RAINBOW_REVIEW_PERFECT_BONUS = 50;
export const FLAT_COINS_PER_CORRECT = 5;
export const BASE_LIVES = 3;
