import { useEffect } from 'react';

interface Props {
  coinsAwarded: number;
  speedLabel: string;
  hasSpeedBonus: boolean;
  onDone: () => void;
}

export function CorrectOverlay({ coinsAwarded, speedLabel, hasSpeedBonus, onDone }: Props) {
  useEffect(() => {
    const t = setTimeout(onDone, 1200);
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
          padding: '24px 40px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          boxShadow: '0 8px 32px rgba(34, 197, 94, 0.3), 0 2px 8px rgba(0,0,0,0.1)',
          border: '3px solid #22c55e',
        }}
      >
        {hasSpeedBonus ? (
          <>
            <div style={{ fontSize: '2.5rem' }}>🎁</div>
            <div
              style={{
                fontSize: '1.4rem',
                fontWeight: 800,
                color: '#16a34a',
              }}
            >
              {speedLabel}
            </div>
            <div
              style={{
                fontSize: '1.2rem',
                fontWeight: 700,
                color: '#b45309',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              +{coinsAwarded} &#x1FA99;
            </div>
          </>
        ) : (
          <>
            <div style={{ fontSize: '2.5rem' }}>&#x2705;</div>
            <div
              style={{
                fontSize: '1.4rem',
                fontWeight: 800,
                color: '#16a34a',
              }}
            >
              Correct!
            </div>
            <div
              style={{
                fontSize: '1rem',
                fontWeight: 700,
                color: '#b45309',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              +{coinsAwarded} &#x1FA99;
            </div>
          </>
        )}
      </div>
    </div>
  );
}
