import React from 'react';
import { useAudio } from '../context/AudioContext';

export const MiniPlayer: React.FC = () => {
  const { currentTrack, isPlaying, togglePlayPause, nextTrack, prevTrack, setActiveScreen, currentTime, duration } = useAudio();

  if (!currentTrack) return null;

  const progressPercent = Math.min(100, Math.max(0, (currentTime / (duration || 1)) * 100));

  return (
    <div className="fixed bottom-20 left-4 right-4 z-40 max-w-md mx-auto">
      <div className="glass-effect rounded-2xl p-2.5 border border-white/10 shadow-2xl flex items-center gap-3 backdrop-blur-xl relative overflow-hidden group">
        {/* Track thumbnail */}
        <div 
          onClick={() => setActiveScreen('now-playing')} 
          className="size-11 rounded-lg bg-cover bg-center shadow-md flex-shrink-0 cursor-pointer relative overflow-hidden"
          style={{ backgroundImage: `url("${currentTrack.coverUrl}")` }}
        >
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
        </div>

        {/* Title & Artist */}
        <div 
          onClick={() => setActiveScreen('now-playing')} 
          className="flex-1 min-w-0 cursor-pointer"
        >
          <h5 className="text-sm font-bold text-white truncate leading-tight">{currentTrack.title}</h5>
          <p className="text-[11px] text-slate-400 font-medium truncate mt-0.5">{currentTrack.artist}</p>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-1.5 pr-1">
          <button 
            onClick={(e) => { e.stopPropagation(); prevTrack(); }}
            className="size-9 flex items-center justify-center rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-all active:scale-90"
            title="Previous track"
          >
            <span className="material-symbols-outlined text-2xl">skip_previous</span>
          </button>

          <button 
            onClick={(e) => { e.stopPropagation(); togglePlayPause(); }}
            className="size-10 bg-[#005c99] hover:bg-[#0070bb] rounded-full flex items-center justify-center text-white shadow-lg shadow-[#005c99]/40 active:scale-95 transition-all"
            title={isPlaying ? "Pause" : "Play"}
          >
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              {isPlaying ? 'pause' : 'play_arrow'}
            </span>
          </button>

          <button 
            onClick={(e) => { e.stopPropagation(); nextTrack(); }}
            className="size-9 flex items-center justify-center rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-all active:scale-90"
            title="Next track"
          >
            <span className="material-symbols-outlined text-2xl">skip_next</span>
          </button>
        </div>

        {/* Progress Line */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 px-2">
          <div className="relative w-full h-full bg-white/10 rounded-full overflow-hidden">
            <div 
              className="absolute left-0 top-0 h-full bg-[#005c99] rounded-full shadow-[0_0_8px_rgba(0,92,153,0.8)] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
