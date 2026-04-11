import { useMemo, useState, useRef } from 'react';
import { useGameState } from '../../hooks/useGameState';
import { TABLE_NUMBERS, TABLE_UNLOCK_COSTS } from '../../constants/tables';
import { CoinBadge } from '../../components/CoinBadge';
import { BigButton } from '../../components/BigButton';
import { TableCard } from './TableCard';
import { RainbowSky } from './RainbowSky';
import { exportState, importState } from '../../state/localStorage';
import styles from './LevelSelect.module.css';

export function LevelSelect() {
  const { state, dispatch } = useGameState();
  const [showSettings, setShowSettings] = useState(false);
  const [importValue, setImportValue] = useState('');
  const [copyFeedback, setCopyFeedback] = useState(false);
  const [importError, setImportError] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const completedTables = useMemo(
    () => TABLE_NUMBERS.filter((n) => state.tables[n]?.completed),
    [state.tables],
  );

  const handlePlay = (tableNumber: number) => {
    dispatch({ type: 'START_QUIZ', tableNumber });
  };

  const handleUnlock = (tableNumber: number) => {
    dispatch({ type: 'UNLOCK_TABLE', tableNumber });
  };

  const handleRainbowReview = () => {
    dispatch({ type: 'START_RAINBOW_REVIEW', completedTables: [...completedTables] });
  };

  const handleExport = () => {
    const encoded = exportState(state);
    navigator.clipboard.writeText(encoded).then(() => {
      setCopyFeedback(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopyFeedback(false), 2000);
    });
  };

  const handleImport = () => {
    const restored = importState(importValue.trim());
    if (restored) {
      dispatch({ type: 'RESTORE_STATE', state: restored });
      setImportValue('');
      setImportError(false);
      setShowSettings(false);
    } else {
      setImportError(true);
    }
  };

  return (
    <div className={styles.screen}>
      <div className={styles.topBar}>
        <CoinBadge />
        <div className={styles.topBarRight}>
          <button
            className={styles.settingsBtn}
            onClick={() => setShowSettings(!showSettings)}
            aria-label="Settings"
          >
            &#9881;
          </button>
          <BigButton
            size="small"
            variant="secondary"
            onClick={() => dispatch({ type: 'NAVIGATE', screen: 'shop' })}
          >
            Shop
          </BigButton>
        </div>
      </div>

      {showSettings && (
        <div className={styles.settingsSection}>
          <div className={styles.settingsRow}>
            <button className={styles.settingsAction} onClick={handleExport}>
              {copyFeedback ? 'Copied!' : 'Export Save'}
            </button>
          </div>
          <div className={styles.settingsRow}>
            <input
              className={styles.settingsInput}
              type="text"
              placeholder="Paste save data here..."
              value={importValue}
              onChange={(e) => { setImportValue(e.target.value); setImportError(false); }}
            />
            <button
              className={styles.settingsAction}
              onClick={handleImport}
              disabled={!importValue.trim()}
            >
              Restore
            </button>
          </div>
          {importError && (
            <p className={styles.settingsError}>Invalid save data</p>
          )}
        </div>
      )}

      <div className={styles.rainbowArea}>
        <RainbowSky tables={state.tables} />
      </div>

      <h2 className={styles.heading}>Choose a Table</h2>

      <div className={styles.grid}>
        {TABLE_NUMBERS.map((num) => (
          <TableCard
            key={num}
            tableNumber={num}
            progress={state.tables[num]}
            onPlay={() => handlePlay(num)}
            onUnlock={() => handleUnlock(num)}
            canAfford={state.coins >= TABLE_UNLOCK_COSTS[num]}
          />
        ))}
      </div>

      {completedTables.length >= 2 && (
        <button
          className={styles.rainbowReviewBtn}
          onClick={handleRainbowReview}
        >
          <span className={styles.rainbowReviewIcon}>🌈</span>
          <div className={styles.rainbowReviewText}>
            <span className={styles.rainbowReviewTitle}>Rainbow Review</span>
            <span className={styles.rainbowReviewDesc}>
              12 mixed questions from {completedTables.length} completed tables
            </span>
          </div>
        </button>
      )}

      <div className={styles.buttons}>
        <BigButton
          size="small"
          variant="secondary"
          onClick={() => dispatch({ type: 'NAVIGATE', screen: 'title' })}
        >
          Home
        </BigButton>
      </div>
    </div>
  );
}
