interface Props {
  lives: number;
  maxLives: number;
}

export function LivesDisplay({ lives, maxLives }: Props) {
  return (
    <div style={{ display: 'flex', gap: 4, fontSize: '1.5rem' }}>
      {Array.from({ length: maxLives }, (_, i) => (
        <span
          key={i}
          style={{
            opacity: i < lives ? 1 : 0.2,
            transition: 'opacity 0.3s, transform 0.3s',
            transform: i < lives ? 'scale(1)' : 'scale(0.8)',
          }}
        >
          ❤️
        </span>
      ))}
    </div>
  );
}
