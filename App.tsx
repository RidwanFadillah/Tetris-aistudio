
import React, { useState } from 'react';
import { AppScreen } from './types';
import MainMenu from './components/MainMenu';
import GameScreen from './components/GameScreen';
import HighScores from './components/HighScores';

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>('MENU');
  const [isMuted, setIsMuted] = useState(false);

  const navigateTo = (newScreen: AppScreen) => {
    setScreen(newScreen);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background-dark overflow-hidden">
      {/* Dynamic Screen Rendering */}
      {screen === 'MENU' && (
        <MainMenu 
          onStart={() => navigateTo('GAME')} 
          onScores={() => navigateTo('SCORES')}
          isMuted={isMuted}
          toggleMute={() => setIsMuted(!isMuted)}
        />
      )}
      
      {screen === 'GAME' && (
        <GameScreen 
          onExit={() => navigateTo('MENU')} 
          isMuted={isMuted}
          toggleMute={() => setIsMuted(!isMuted)}
        />
      )}

      {screen === 'SCORES' && (
        <HighScores 
          onBack={() => navigateTo('MENU')} 
          onPlayAgain={() => navigateTo('GAME')}
        />
      )}
    </div>
  );
};

export default App;
