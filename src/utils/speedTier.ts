import { SPEED_THRESHOLDS } from '../constants/coins';
import type { SpeedThreshold } from '../types/quiz';

export function getSpeedTier(timeMs: number): SpeedThreshold {
  for (const threshold of SPEED_THRESHOLDS) {
    if (timeMs <= threshold.maxMs) {
      return threshold;
    }
  }
  return SPEED_THRESHOLDS[SPEED_THRESHOLDS.length - 1];
}
