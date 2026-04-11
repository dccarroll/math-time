import { useState, useCallback } from 'react';

export function useConfetti() {
  const [active, setActive] = useState(false);

  const fire = useCallback(() => {
    setActive(true);
    setTimeout(() => setActive(false), 1500);
  }, []);

  return { active, fire };
}
