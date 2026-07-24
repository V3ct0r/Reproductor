import React from 'react';
import { AudioProvider, useAudio } from './context/AudioContext';
import { HomeScreen } from './screens/HomeScreen';
import { SearchScreen } from './screens/SearchScreen';
import { LibraryScreen } from './screens/LibraryScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { NowPlayingScreen } from './screens/NowPlayingScreen';
import { LyricsScreen } from './screens/LyricsScreen';
import { MiniPlayer } from './components/MiniPlayer';
import { Navigation } from './components/Navigation';

const MainAppContent: React.FC = () => {
  const { activeScreen } = useAudio();

  const renderScreen = () => {
    switch (activeScreen) {
      case 'home':
        return <HomeScreen />;
      case 'search':
        return <SearchScreen />;
      case 'library':
        return <LibraryScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'now-playing':
        return <NowPlayingScreen />;
      case 'lyrics':
        return <LyricsScreen />;
      default:
        return <HomeScreen />;
    }
  };

  const isFullscreenView = activeScreen === 'now-playing' || activeScreen === 'lyrics';

  return (
    <div className="min-h-screen bg-[#0d141f] text-white flex justify-center items-center selection:bg-[#005c99]/40 font-sans">
      <div className="w-full max-w-md min-h-screen bg-[#101a28] relative shadow-2xl overflow-x-hidden flex flex-col">
        {/* Render current view */}
        <div className="flex-1 w-full">
          {renderScreen()}
        </div>

        {/* Floating Mini Player (visible on standard views) */}
        {!isFullscreenView && <MiniPlayer />}

        {/* Bottom Tab Bar Navigation */}
        {!isFullscreenView && <Navigation />}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AudioProvider>
      <MainAppContent />
    </AudioProvider>
  );
}
