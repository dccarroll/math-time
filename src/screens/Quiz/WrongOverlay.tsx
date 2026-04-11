import { useEffect } from 'react';
import type { Question } from '../../types/game';

interface Props {
  question: Question;
  userAnswer: number;
  onDone: () => void;
}

export function WrongOverlay({ question, userAnswer, onDone }: Props) {
  useEffect(() => {
    const t = setTimeout(onDone, 2500);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
        pointerEvents: 'none',
        animation: 'fadeIn 0.15s ease-out',
      }}
    >
      <div
        style={{
          background: '#ffffff',
          borderRadius: 24,
          padding: '24px 36px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          boxShadow: '0 8px 32px rgba(239, 68, 68, 0.2), 0 2px 8px rgba(0,0,0,0.1)',
          border: '3px solid #f87171',
        }}
      >
        <div style={{ fontSize: '1.3rem', fontWeight: 700, color: '#6b7280' }}>
          Not quite!
        </div>
        <div
          style={{
            fontSize: '1rem',
            color: '#9ca3af',
            textDecoration: 'line-through',
          }}
        >
          {question.a} &times; {question.b} = {userAnswer}
        </div>
        <div
          style={{
            fontSize: '1.6rem',
            fontWeight: 800,
            color: '#1a1a2e',
          }}
        >
          {question.a} &times; {question.b} = {question.answer}
        </div>
        <div
          style={{
            fontSize: '0.9rem',
            color: '#9ca3af',
          }}
        >
          Remember this one!
        </div>
      </div>
    </div>
  );
}
