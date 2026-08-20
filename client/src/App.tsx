import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AppFrame } from '@/components/layout/AppFrame';
import { AudioProvider } from '@/context/AudioContext';
import { GameProvider } from '@/context/GameContext';
import { getAllImageUrls, preloadImages } from '@/lib/preloadImages';
import { AppRouter } from '@/router/AppRouter';

export function App() {
  useEffect(() => {
    preloadImages(getAllImageUrls());
  }, []);

  return (
    <BrowserRouter>
      <GameProvider>
        <AudioProvider>
          <AppFrame>
            <AppRouter />
          </AppFrame>
        </AudioProvider>
      </GameProvider>
    </BrowserRouter>
  );
}
