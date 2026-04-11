import { useMemo } from 'react';
import { useGameState } from '../../hooks/useGameState';
import { QUESTIONS_PER_TABLE } from '../../constants/tables';
import { PERFECT_ROUND_BONUS, RAINBOW_REVIEW_PERFECT_BONUS } from '../../constants/coins';
import { BigButton } from '../../components/BigButton';
import { ConfettiCanvas } from '../../components/ConfettiCanvas';
import styles from './ResultsScreen.module.css';

export function ResultsScreen() {
  const { state, dispatch } = useGameState();
  const quiz = state.activeQuiz;

  const stats = useMemo(() => {
    if (!quiz) return null;
    const correct = quiz.results.filter(r => r.correct).length;
    const total = quiz.results.length;
    const allCorrect = correct === QUESTIONS_PER_TABLE;
    const isPerfect = allCorrect && quiz.lives === quiz.maxLives;

    let bonus = 0;
    if (quiz.isRainbowReview) {
      bonus = isPerfect ? RAINBOW_REVIEW_PERFECT_BONUS : allCorrect ? PERFECT_ROUND_BONUS : 0;
    } else {
      bonus = isPerfect ? PERFECT_ROUND_BONUS : 0;
    }

    const totalCoins = quiz.coinsEarned + bonus;

    return {
      correct,
      total,
      allCorrect,
      isPerfect,
      bonus,
      totalCoins,
      tableNumber: quiz.tableNumber,
      isRainbowReview: quiz.isRainbowReview,
    };
  }, [quiz]);

  if (!stats) {
    return (
      <div className={styles.screen}>
        <h1 className={styles.title}>No results</h1>
        <BigButton onClick={() => dispatch({ type: 'NAVIGATE', screen: 'levelSelect' })}>
          Back to Tables
        </BigButton>
      </div>
    );
  }

  const label = stats.isRainbowReview ? 'Rainbow Review' : `${stats.tableNumber}× Table`;

  return (
    <div className={styles.screen}>
      <ConfettiCanvas active={stats.isPerfect} />

      <h1 className={styles.title}>
        {stats.isPerfect
          ? '🌟 PERFECT! 🌟'
          : stats.allCorrect
            ? '🎉 Complete!'
            : 'Round Over'}
      </h1>

      <div className={styles.stats}>
        <div className={styles.statRow}>
          <span className={styles.statLabel}>Mode</span>
          <span className={styles.statValue}>{label}</span>
        </div>
        <div className={styles.statRow}>
          <span className={styles.statLabel}>Score</span>
          <span className={styles.statValue}>{stats.correct} / {stats.total}</span>
        </div>
        <div className={styles.statRow}>
          <span className={styles.statLabel}>Best Streak</span>
          <span className={styles.statValue}>{quiz!.bestStreakThisRound} in a row</span>
        </div>
        <div className={styles.statRow}>
          <span className={styles.statLabel}>Coins Earned</span>
          <span className={styles.statValue}>{quiz!.coinsEarned} &#x1FA99;</span>
        </div>
        {stats.bonus > 0 && (
          <div className={styles.statRow}>
            <span className={styles.statLabel}>
              {stats.isRainbowReview && stats.isPerfect ? 'Rainbow Bonus!' : 'Perfect Bonus!'}
            </span>
            <span className={styles.statValue}>+{stats.bonus} &#x1FA99;</span>
          </div>
        )}
      </div>

      <div className={styles.coinTotal}>
        Total: {stats.totalCoins} &#x1FA99;
      </div>

      <div className={styles.buttons}>
        {stats.isRainbowReview ? (
          <BigButton
            onClick={() => {
              const completed = Object.entries(state.tables)
                .filter(([, t]) => t.completed)
                .map(([n]) => Number(n));
              dispatch({ type: 'START_RAINBOW_REVIEW', completedTables: completed });
            }}
          >
            Play Again
          </BigButton>
        ) : (
          <BigButton onClick={() => dispatch({ type: 'START_QUIZ', tableNumber: stats.tableNumber })}>
            Play Again
          </BigButton>
        )}
        <BigButton
          variant="secondary"
          onClick={() => dispatch({ type: 'NAVIGATE', screen: 'levelSelect' })}
        >
          Back to Tables
        </BigButton>
      </div>
    </div>
  );
}
