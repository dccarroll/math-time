import type { ReactNode } from 'react';
import styles from './ScreenContainer.module.css';

interface Props {
  children: ReactNode;
}

export function ScreenContainer({ children }: Props) {
  return <div className={styles.container}>{children}</div>;
}
