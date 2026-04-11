import { useState, useEffect } from 'react';
import { PET_ITEMS } from '../constants/shop';
import { useGameState } from '../hooks/useGameState';

interface Props {
  reaction?: 'correct' | 'wrong' | null;
}

const PET_MESSAGES: Record<string, { correct: string[]; wrong: string[] }> = {
  'pet-kitten':  { correct: ['Purrrfect!', 'Meow-velous!', 'Paw-some!'],     wrong: ['You got this!', 'Try again!', 'Meow, so close!'] },
  'pet-unicorn': { correct: ['Magical!', 'Sparkle time!', 'Rainbow power!'],  wrong: ['Believe in yourself!', 'Magic takes practice!', 'Almost!'] },
  'pet-puppy':   { correct: ['Woof woof!', 'Good job!', 'Tail wag!'],        wrong: ['Don\'t give up!', 'Woof, try again!', 'You can do it!'] },
  'pet-bunny':   { correct: ['Hop hop!', 'Bouncing for joy!', 'Yay!'],       wrong: ['Hop to it!', 'Keep bouncing!', 'Almost there!'] },
  'pet-phoenix': { correct: ['Blazing!', 'On fire!', 'Legendary!'],          wrong: ['Rise again!', 'Ashes to glory!', 'You\'ll get it!'] },
};

export function PetCompanion({ reaction }: Props) {
  const { state } = useGameState();
  const [message, setMessage] = useState<string | null>(null);
  const [bounce, setBounce] = useState(false);

  const pet = PET_ITEMS.find(p => p.id === state.activePet);

  useEffect(() => {
    if (!reaction || !state.activePet) return;
    const msgs = PET_MESSAGES[state.activePet]?.[reaction];
    if (msgs) {
      setMessage(msgs[Math.floor(Math.random() * msgs.length)]);
      setBounce(true);
      const t = setTimeout(() => {
        setMessage(null);
        setBounce(false);
      }, 1500);
      return () => clearTimeout(t);
    }
  }, [reaction, state.activePet]);

  if (!pet) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 16,
        right: 16,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        zIndex: 50,
      }}
    >
      {message && (
        <div
          style={{
            background: 'var(--surface)',
            padding: '4px 10px',
            borderRadius: 12,
            fontSize: '0.8rem',
            fontWeight: 600,
            marginBottom: 4,
            color: 'var(--text-primary)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          }}
        >
          {message}
        </div>
      )}
      <span
        style={{
          fontSize: '2.5rem',
          transition: 'transform 0.2s',
          transform: bounce ? 'scale(1.3)' : 'scale(1)',
        }}
      >
        {pet.emoji}
      </span>
    </div>
  );
}
