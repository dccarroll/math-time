import { useGameState } from '../../hooks/useGameState';
import { BigButton } from '../../components/BigButton';
import { soundEngine } from '../../audio/SoundEngine';
import styles from './TitleScreen.module.css';

export function TitleScreen() {
  const { dispatch } = useGameState();

  const handlePlay = () => {
    soundEngine.init();
    dispatch({ type: 'NAVIGATE', screen: 'levelSelect' });
  };

  return (
    <div className={styles.screen}>
      <div className={styles.rainbow}>🌈</div>
      <h1 className={styles.title}>Math Time!</h1>
      <p className={styles.subtitle}>
        The world has lost its rainbows! Solve multiplication problems to bring the colors back!
      </p>
      <BigButton onClick={handlePlay}>
        Let&apos;s Play!
      </BigButton>
    </div>
  );
}
