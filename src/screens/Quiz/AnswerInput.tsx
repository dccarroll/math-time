interface Props {
  value: string;
}

export function AnswerInput({ value }: Props) {
  return (
    <div
      style={{
        fontSize: 'clamp(2rem, 8vw, 3rem)',
        fontWeight: 700,
        textAlign: 'center',
        minHeight: '1.3em',
        padding: '4px 0',
        color: 'var(--text-primary)',
        letterSpacing: 4,
      }}
    >
      {value || (
        <span style={{ opacity: 0.3 }}>...</span>
      )}
    </div>
  );
}
