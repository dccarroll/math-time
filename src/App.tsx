import { useEffect } from 'react';
import { useGameState } from './hooks/useGameState';
import { ScreenContainer } from './components/ScreenContainer';
import { ThemeEffects } from './components/ThemeEffects';
import { TitleScreen } from './screens/TitleScreen/TitleScreen';
import { LevelSelect } from './screens/LevelSelect/LevelSelect';
import { QuizScreen } from './screens/Quiz/QuizScreen';
import { ResultsScreen } from './screens/Results/ResultsScreen';
import { ShopScreen } from './screens/Shop/ShopScreen';
import { soundEngine } from './audio/SoundEngine';
import './App.css';

function AppContent() {
  const { state } = useGameState();

  // Keep sound engine in sync with active theme
  useEffect(() => {
    soundEngine.theme = state.activeTheme;
  }, [state.activeTheme]);

  const renderScreen = () => {
    switch (state.currentScreen) {
      case 'title':
        return <TitleScreen />;
      case 'levelSelect':
        return <LevelSelect />;
      case 'quiz':
        return <QuizScreen />;
      case 'results':
        return <ResultsScreen />;
      case 'shop':
        return <ShopScreen />;
    }
  };

  return (
    <div data-theme={state.activeTheme}>
      <ThemeEffects />
      <ScreenContainer>
        {renderScreen()}
      </ScreenContainer>
    </div>
  );
}

export default function App() {
  return <AppContent />;
}
