import { useGameState } from '../hooks/useGameState';

export function CoinBadge() {
  const { state } = useGameState();
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        background: 'var(--surface)',
        padding: '6px 14px',
        borderRadius: 20,
        fontWeight: 700,
        fontSize: '1rem',
        color: 'var(--coin-color)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      }}
    >
      <span style={{ fontSize: '1.2em' }}>&#x1FA99;</span>
      {state.coins}
    </div>
  );
}
