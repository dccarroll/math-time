import type { Question } from '../../types/game';

interface Props {
  question: Question;
}

export function QuestionDisplay({ question }: Props) {
  return (
    <div
      style={{
        fontSize: 'clamp(2rem, 8vw, 3.5rem)',
        fontWeight: 800,
        textAlign: 'center',
        color: 'var(--text-primary)',
        letterSpacing: 2,
        padding: '8px 0',
      }}
    >
      {question.a} &times; {question.b} = ?
    </div>
  );
}
