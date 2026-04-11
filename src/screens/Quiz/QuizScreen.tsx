import { useState, useCallback, useEffect, useRef } from 'react';
import { useGameState } from '../../hooks/useGameState';
import { useTimer } from '../../hooks/useTimer';
import { useSound } from '../../hooks/useSound';
import { useConfetti } from '../../hooks/useConfetti';
import { getSpeedTier } from '../../utils/speedTier';
import { FLAT_COINS_PER_CORRECT } from '../../constants/coins';
import { QUESTIONS_PER_TABLE } from '../../constants/tables';
import { QuestionDisplay } from './QuestionDisplay';
import { AnswerInput } from './AnswerInput';
import { NumberPad } from './NumberPad';
import { LivesDisplay } from './LivesDisplay';
import { CoinCounter } from './CoinCounter';
import { TreasureChest } from './TreasureChest';
import { CorrectOverlay } from './CorrectOverlay';
import { WrongOverlay } from './WrongOverlay';
import { ConfettiCanvas } from '../../components/ConfettiCanvas';
import { PetCompanion } from '../../components/PetCompanion';
import { BackButton } from '../../components/BackButton';
import styles from './QuizScreen.module.css';

type Overlay = 'none' | 'correct' | 'wrong';

export function QuizScreen() {
  const { state, dispatch } = useGameState();
  const { elapsed, start, reset, stop } = useTimer();
  const { play } = useSound();
  const confetti = useConfetti();
  const [input, setInput] = useState('');
  const [overlay, setOverlay] = useState<Overlay>('none');
  const [lastResult, setLastResult] = useState<{
    coinsAwarded: number;
    speedLabel: string;
    userAnswer: number;
    correct: boolean;
  } | null>(null);
  const [petReaction, setPetReaction] = useState<'correct' | 'wrong' | null>(null);

  const quiz = state.activeQuiz;

  // Start timer on each new quiz session (fix: reset the ref when quiz identity changes)
  const quizStartRef = useRef<number>(0);
  useEffect(() => {
    if (quiz && quiz.startedAt !== quizStartRef.current) {
      quizStartRef.current = quiz.startedAt;
      start();
    }
  }, [quiz, start]);

  const handleSubmit = useCallback(() => {
    if (!quiz || input.length === 0 || overlay !== 'none') return;

    const timeMs = stop();
    const userAnswer = parseInt(input, 10);
    const question = quiz.questions[quiz.currentIndex];
    const correct = userAnswer === question.answer;
    const speedTier = getSpeedTier(timeMs);

    dispatch({ type: 'SUBMIT_ANSWER', userAnswer, timeMs });

    const coinsAwarded = correct
      ? (quiz.hasSpeedBonus ? speedTier.coins : FLAT_COINS_PER_CORRECT)
      : 0;

    setLastResult({
      coinsAwarded,
      speedLabel: quiz.hasSpeedBonus ? speedTier.label : 'Correct!',
      userAnswer,
      correct,
    });

    if (correct) {
      play('correct');
      play('coin');
      confetti.fire();
      setPetReaction('correct');
      setOverlay('correct');
    } else {
      play('wrong');
      setPetReaction('wrong');
      setOverlay('wrong');
    }
  }, [quiz, input, overlay, stop, dispatch, play, confetti]);

  // Use a ref-based callback for overlay done so timeouts aren't reset by re-renders
  const overlayDoneRef = useRef<() => void>(() => {});
  overlayDoneRef.current = () => {
    setOverlay('none');
    setInput('');
    setPetReaction(null);

    if (!quiz) return;

    const nextIndex = quiz.currentIndex + 1;

    if (quiz.lives <= 0 || nextIndex >= quiz.questions.length) {
      dispatch({ type: 'NEXT_QUESTION' });
      dispatch({ type: 'FINISH_QUIZ' });
      play('levelComplete');
      return;
    }

    dispatch({ type: 'NEXT_QUESTION' });
    reset();
  };

  const handleOverlayDone = useCallback(() => {
    overlayDoneRef.current();
  }, []);

  // Safety net: if quiz ends without overlay
  const isQuizOver = quiz && (quiz.currentIndex >= quiz.questions.length || quiz.lives <= 0);
  useEffect(() => {
    if (isQuizOver && overlay === 'none') {
      dispatch({ type: 'FINISH_QUIZ' });
    }
  }, [isQuizOver, overlay, dispatch]);

  if (!quiz) return null;
  if (isQuizOver && overlay === 'none') return null;

  const question = quiz.questions[Math.min(quiz.currentIndex, quiz.questions.length - 1)];
  const progress = `${Math.min(quiz.currentIndex + 1, QUESTIONS_PER_TABLE)} / ${QUESTIONS_PER_TABLE}`;

  return (
    <div className={styles.screen}>
      {/* Row 1: Quit + Treasure Chest (bonus mode) or Coins (normal mode) */}
      <div className={styles.topBar}>
        <BackButton
          label="Quit"
          onClick={() => {
            dispatch({ type: 'FINISH_QUIZ' });
          }}
        />
        {quiz.hasSpeedBonus ? (
          <TreasureChest elapsedMs={elapsed} />
        ) : (
          <CoinCounter coins={quiz.coinsEarned} />
        )}
      </div>

      {/* Row 2: Hearts + Progress */}
      <div className={styles.statusBar}>
        <LivesDisplay lives={quiz.lives} maxLives={quiz.maxLives} />
        <span className={styles.progress}>{progress}</span>
        {/* Show coin counter on its own row in bonus mode */}
        {quiz.hasSpeedBonus && <CoinCounter coins={quiz.coinsEarned} />}
      </div>

      {/* Middle: Question + typed answer */}
      <div className={styles.questionArea}>
        <QuestionDisplay question={question} />
        <AnswerInput value={input} />
      </div>

      {/* Bottom: Number pad */}
      <div className={styles.padArea}>
        <NumberPad
          value={input}
          onChange={setInput}
          onSubmit={handleSubmit}
          disabled={overlay !== 'none'}
        />
      </div>

      <ConfettiCanvas active={confetti.active} />
      <PetCompanion reaction={petReaction} />

      {overlay === 'correct' && lastResult && (
        <CorrectOverlay
          coinsAwarded={lastResult.coinsAwarded}
          speedLabel={lastResult.speedLabel}
          hasSpeedBonus={quiz.hasSpeedBonus}
          onDone={handleOverlayDone}
        />
      )}
      {overlay === 'wrong' && lastResult && (
        <WrongOverlay
          question={question}
          userAnswer={lastResult.userAnswer}
          onDone={handleOverlayDone}
        />
      )}
    </div>
  );
}
