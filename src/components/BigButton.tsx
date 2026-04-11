import type { ReactNode, ButtonHTMLAttributes } from 'react';
import styles from './BigButton.module.css';
import { soundEngine } from '../audio/SoundEngine';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'normal' | 'small';
}

export function BigButton({ children, variant = 'primary', size = 'normal', onClick, ...rest }: Props) {
  const className = [
    styles.button,
    variant === 'secondary' ? styles.secondary : '',
    size === 'small' ? styles.small : '',
  ].join(' ');

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundEngine.play('tap');
    onClick?.(e);
  };

  return (
    <button className={className} onClick={handleClick} {...rest}>
      {children}
    </button>
  );
}
