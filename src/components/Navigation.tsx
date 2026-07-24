import React from 'react';
import { useAudio } from '../context/AudioContext';
import { ScreenView } from '../types';

export const Navigation: React.FC = () => {
  const { activeScreen, setActiveScreen } = useAudio();

  // Hide nav on full NowPlaying or Lyrics view for immersive full-screen experience
  if (activeScreen === 'now-playing' || activeScreen === 'lyrics') {
    return null;
  }

  const navItems: { id: ScreenView; label: string; icon: string }[] = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'search', label: 'Search', icon: 'search' },
    { id: 'library', label: 'Library', icon: 'library_music' },
    { id: 'profile', label: 'Profile', icon: 'person' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#101a28] border-t border-slate-800/80 px-6 pt-3 pb-6 max-w-md mx-auto">
      <div className="flex items-center justify-between">
        {navItems.map((item) => {
          const isActive = activeScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveScreen(item.id)}
              className={`flex flex-col items-center gap-1 transition-all duration-200 active:scale-95 ${
                isActive ? 'text-[#005c99]' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span
                className="material-symbols-outlined text-2xl transition-transform"
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              <span className={`text-[10px] font-bold ${isActive ? 'text-[#005c99]' : 'text-slate-400'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
      {/* iOS Home Indicator */}
      <div className="mt-2 flex justify-center">
        <div className="w-32 h-1 bg-white/10 rounded-full" />
      </div>
    </nav>
  );
};
