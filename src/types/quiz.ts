export type SpeedTier = 'fast' | 'medium' | 'slow' | 'verySlow';

export interface SpeedThreshold {
  tier: SpeedTier;
  maxMs: number;
  coins: number;
  label: string;
}
