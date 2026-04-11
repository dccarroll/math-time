interface Props {
  coins: number;
}

export function CoinCounter({ coins }: Props) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        fontSize: '1.1rem',
        fontWeight: 700,
        color: 'var(--coin-color)',
      }}
    >
      <span>&#x1FA99;</span>
      <span style={{ transition: 'transform 0.2s' }}>{coins}</span>
    </div>
  );
}
