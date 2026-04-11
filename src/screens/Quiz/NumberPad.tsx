import { useEffect, useCallback } from 'react';
import styles from './NumberPad.module.css';
import { soundEngine } from '../../audio/SoundEngine';

interface Props {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
}

const MAX_DIGITS = 3;

export function NumberPad({ value, onChange, onSubmit, disabled = false }: Props) {
  const appendDigit = useCallback(
    (digit: string) => {
      if (disabled) return;
      if (value.length >= MAX_DIGITS) return;
      soundEngine.play('tap');
      onChange(value + digit);
    },
    [value, onChange, disabled],
  );

  const backspace = useCallback(() => {
    if (disabled) return;
    soundEngine.play('tap');
    onChange(value.slice(0, -1));
  }, [value, onChange, disabled]);

  const submit = useCallback(() => {
    if (disabled || value.length === 0) return;
    onSubmit();
  }, [disabled, value, onSubmit]);

  // Keyboard support
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (disabled) return;
      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        appendDigit(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        backspace();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        submit();
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [disabled, appendDigit, backspace, submit]);

  const numKeys = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <div className={styles.grid}>
      {numKeys.map((n) => (
        <button
          key={n}
          className={styles.key}
          onClick={() => appendDigit(String(n))}
          disabled={disabled || value.length >= MAX_DIGITS}
        >
          {n}
        </button>
      ))}
      <button
        className={`${styles.key} ${styles.backspace}`}
        onClick={backspace}
        disabled={disabled || value.length === 0}
      >
        &#x232B;
      </button>
      <button
        className={styles.key}
        onClick={() => appendDigit('0')}
        disabled={disabled || value.length >= MAX_DIGITS}
      >
        0
      </button>
      <button
        className={`${styles.key} ${styles.go}`}
        onClick={submit}
        disabled={disabled || value.length === 0}
      >
        GO
      </button>
    </div>
  );
}
