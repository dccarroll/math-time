import type { TableProgress } from '../../types/game';
import { TABLE_UNLOCK_COSTS } from '../../constants/tables';
import { RAINBOW_COLORS } from '../../constants/rainbow';
import { soundEngine } from '../../audio/SoundEngine';

interface Props {
  tableNumber: number;
  progress: TableProgress;
  onPlay: () => void;
  onUnlock: () => void;
  canAfford: boolean;
}

export function TableCard({ tableNumber, progress, onPlay, onUnlock, canAfford }: Props) {
  const cost = TABLE_UNLOCK_COSTS[tableNumber];
  const rainbowColor = RAINBOW_COLORS[tableNumber];

  if (!progress.unlocked) {
    return (
      <button
        onClick={() => {
          soundEngine.play('tap');
          if (canAfford) onUnlock();
        }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 12,
          borderRadius: 16,
          border: '2px dashed var(--text-secondary)',
          background: 'transparent',
          cursor: canAfford ? 'pointer' : 'not-allowed',
          opacity: canAfford ? 0.8 : 0.4,
          minHeight: 90,
          touchAction: 'manipulation',
          color: 'var(--text-secondary)',
        }}
      >
        <span style={{ fontSize: '1.5rem' }}>🔒</span>
        <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>{tableNumber}×</span>
        <span style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: 2 }}>
          {cost} <span>&#x1FA99;</span>
        </span>
      </button>
    );
  }

  // Completed: solid rainbow color. Unlocked but incomplete: faded rainbow tint.
  const bg = progress.completed ? rainbowColor : `${rainbowColor}25`;
  const textColor = progress.completed ? '#ffffff' : 'var(--text-primary)';
  const border = progress.completed ? 'none' : `2px solid ${rainbowColor}50`;

  return (
    <button
      onClick={() => {
        soundEngine.play('tap');
        onPlay();
      }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 12,
        borderRadius: 16,
        border,
        background: bg,
        color: textColor,
        cursor: 'pointer',
        minHeight: 90,
        touchAction: 'manipulation',
        transition: 'transform 0.1s',
        boxShadow: progress.completed
          ? `0 3px 12px ${rainbowColor}40`
          : '0 2px 8px rgba(0,0,0,0.08)',
      }}
    >
      <span style={{ fontWeight: 800, fontSize: '1.4rem' }}>{tableNumber}×</span>
      {progress.completed && (
        <span style={{ fontSize: '0.8rem', opacity: 0.9 }}>Complete</span>
      )}
      {!progress.completed && progress.bestScore > 0 && (
        <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>
          Best: {progress.bestScore}/12
        </span>
      )}
    </button>
  );
}
