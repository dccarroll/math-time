import { soundEngine } from '../audio/SoundEngine';

interface Props {
  onClick: () => void;
  label?: string;
}

export function BackButton({ onClick, label = 'Back' }: Props) {
  return (
    <button
      onClick={() => {
        soundEngine.play('tap');
        onClick();
      }}
      style={{
        background: 'none',
        border: 'none',
        color: 'var(--text-secondary)',
        fontSize: '1rem',
        fontWeight: 600,
        cursor: 'pointer',
        padding: '8px 12px',
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        touchAction: 'manipulation',
      }}
    >
      <span style={{ fontSize: '1.2em' }}>&larr;</span> {label}
    </button>
  );
}
