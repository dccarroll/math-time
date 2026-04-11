import { useGameState } from '../hooks/useGameState';
import styles from './ThemeEffects.module.css';

export function ThemeEffects() {
  const { state } = useGameState();
  const theme = state.activeTheme;

  switch (theme) {
    case 'rainbow':
      return (
        <div className={`${styles.layer} ${styles.rainbow}`}>
          {/* Floating sparkles */}
          {['✨', '⭐', '💫', '✨', '⭐', '💫', '✨', '⭐'].map((e, i) => (
            <span key={i} className={styles.particle}>{e}</span>
          ))}
        </div>
      );

    case 'ocean':
      return (
        <div className={`${styles.layer} ${styles.ocean}`}>
          {/* Bubbles */}
          {['🫧', '🫧', '🫧', '🫧', '🫧', '🫧', '🫧', '🫧'].map((e, i) => (
            <span key={i} className={styles.particle}>{e}</span>
          ))}
          {/* Fish */}
          <span className={styles.fish}>🐠</span>
          <span className={styles.fish}>🐟</span>
          <span className={styles.fish}>🐡</span>
          {/* Wave */}
          <div className={styles.wave} />
        </div>
      );

    case 'space':
      return (
        <div className={`${styles.layer} ${styles.space}`}>
          {/* Twinkling stars */}
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className={styles.star} />
          ))}
          {/* Shooting stars */}
          <span className={styles.shootingStar}>☄️</span>
          <span className={styles.shootingStar}>💫</span>
          {/* Planets */}
          <span className={styles.planet}>🪐</span>
          <span className={styles.planet}>🌙</span>
        </div>
      );

    case 'leprechaun':
      return (
        <div className={`${styles.layer} ${styles.leprechaun}`}>
          {/* Falling shamrocks */}
          {['🍀', '☘️', '🍀', '☘️', '🍀', '☘️', '🍀', '☘️'].map((e, i) => (
            <span key={i} className={styles.particle}>{e}</span>
          ))}
          {/* Floating gold coins */}
          {['🪙', '🪙', '🪙', '🪙'].map((e, i) => (
            <span key={`coin-${i}`} className={styles.goldCoin}>{e}</span>
          ))}
          {/* Pot of gold & leprechaun */}
          <span className={styles.potOfGold}>🏺</span>
          <span className={styles.leprechaunChar}>🧙</span>
        </div>
      );

    case 'candy':
      return (
        <div className={`${styles.layer} ${styles.candy}`}>
          {/* Falling candy */}
          {['🍬', '🍭', '🍫', '🧁', '🍩', '🍪', '🍬', '🍭'].map((e, i) => (
            <span key={i} className={styles.particle}>{e}</span>
          ))}
          {/* Lollipops */}
          <span className={styles.lollipop}>🍭</span>
          <span className={styles.lollipop}>🍭</span>
        </div>
      );

    case 'forest':
      return (
        <div className={`${styles.layer} ${styles.forest}`}>
          {/* Fireflies */}
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className={styles.firefly} />
          ))}
          {/* Falling leaves */}
          {['🍂', '🍃', '🍁', '🍃'].map((e, i) => (
            <span key={`leaf-${i}`} className={styles.leaf}>{e}</span>
          ))}
          {/* Mushrooms */}
          <span className={styles.mushroom}>🍄</span>
          <span className={styles.mushroom}>🍄</span>
        </div>
      );

    default:
      return null;
  }
}
