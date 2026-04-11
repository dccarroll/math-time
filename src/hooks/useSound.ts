import { useCallback } from 'react';
import { soundEngine } from '../audio/SoundEngine';

type SoundType = 'tap' | 'correct' | 'wrong' | 'coin' | 'levelComplete' | 'perfect';

export function useSound() {
  const play = useCallback((sound: SoundType) => {
    soundEngine.play(sound);
  }, []);

  return { play };
}
