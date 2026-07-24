import React, { useEffect, useRef } from 'react';
import { useAudio } from '../context/AudioContext';

export const LyricsScreen: React.FC = () => {
  const { 
    currentTrack, 
    currentTime, 
    duration, 
    isPlaying, 
    togglePlayPause, 
    nextTrack, 
    prevTrack, 
    seekTo, 
    setActiveScreen 
  } = useAudio();

  const activeLineRef = useRef<HTMLDivElement | null>(null);

  const lyrics = currentTrack.lyrics && currentTrack.lyrics.length > 0 
    ? currentTrack.lyrics 
    : [
        { id: "gen1", time: 0, text: `Listening to ${currentTrack.title}...` },
        { id: "gen2", time: 4, text: `By ${currentTrack.artist}` },
        { id: "gen3", time: 8, text: "Syncing lyrics from audio stream..." },
        { id: "gen4", time: 15, text: "Enjoy the rhythm and deep bass" },
        { id: "gen5", time: 22, text: "Feel the neon blue glow" }
      ];

  // Determine current active lyric index
  let activeIndex = 0;
  for (let i = 0; i < lyrics.length; i++) {
    if (currentTime >= lyrics[i].time) {
      activeIndex = i;
    }
  }

  // Smooth scroll active lyric into middle view
  useEffect(() => {
    if (activeLineRef.current) {
      activeLineRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [activeIndex]);

  const progressPercent = Math.min(100, Math.max(0, (currentTime / (duration || 1)) * 100));

  return (
    <div className="relative flex h-screen w-full flex-col lyrics-gradient overflow-hidden text-white select-none max-w-md mx-auto">
      {/* Top Navigation */}
      <div className="flex items-center p-4 pt-10 pb-2 justify-between z-20 bg-black/10 backdrop-blur-sm">
        <button 
          onClick={() => setActiveScreen('now-playing')}
          className="text-white flex size-12 shrink-0 items-center justify-start hover:text-[#5CCFFF] transition-colors"
          title="Back to Player"
        >
          <span className="material-symbols-outlined text-3xl">expand_more</span>
        </button>

        <div className="flex flex-col items-center flex-1">
          <h2 className="text-white/60 text-xs font-medium uppercase tracking-[0.2em]">Now Playing</h2>
          <h3 className="text-white text-sm font-bold leading-tight truncate max-w-[180px]">{currentTrack.title}</h3>
        </div>

        <div className="flex w-12 items-center justify-end">
          <button 
            onClick={() => setActiveScreen('now-playing')}
            className="flex items-center justify-center rounded-lg h-12 bg-transparent text-white hover:text-[#5CCFFF] transition-colors"
          >
            <span className="material-symbols-outlined">more_horiz</span>
          </button>
        </div>
      </div>

      {/* Lyrics Container */}
      <div className="flex-1 overflow-y-auto px-6 py-10 flex flex-col gap-8 z-10 hide-scrollbar pb-48">
        {lyrics.map((line, idx) => {
          const isActive = idx === activeIndex;
          const isPast = idx < activeIndex;
          const diff = Math.abs(idx - activeIndex);

          // Calculate opacity fading based on distance from active line
          let opacityClass = 'opacity-10';
          if (isActive) opacityClass = 'opacity-100';
          else if (diff === 1) opacityClass = isPast ? 'opacity-40' : 'opacity-60';
          else if (diff === 2) opacityClass = isPast ? 'opacity-20' : 'opacity-30';

          return (
            <div 
              key={line.id} 
              ref={isActive ? activeLineRef : null}
              onClick={() => seekTo(line.time)}
              className={`transition-all duration-500 cursor-pointer hover:opacity-100 ${
                isActive ? 'py-4 active-lyric-container' : ''
              }`}
            >
              {isActive ? (
                <div>
                  <h1 className="text-[#5CCFFF] text-[38px] sm:text-[40px] font-black leading-tight glow-active tracking-tight font-display">
                    {line.text}
                  </h1>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="h-1 w-12 bg-[#5CCFFF] rounded-full shadow-[0_0_10px_#5CCFFF]" />
                    <div className="h-1 w-1 bg-[#5CCFFF]/40 rounded-full" />
                  </div>
                </div>
              ) : (
                <p className={`text-white font-bold leading-relaxed transition-all ${opacityClass} ${
                  diff === 1 ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                }`}>
                  {line.text}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Background Artwork Blur (Subtle) */}
      <div className="absolute inset-0 pointer-events-none opacity-25 z-0">
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-cover bg-center blur-[110px]"
          style={{ backgroundImage: `url("${currentTrack.coverUrl}")` }}
        />
      </div>

      {/* Floating Glass Control Bar */}
      <div className="fixed bottom-8 left-0 right-0 px-6 z-30 max-w-md mx-auto">
        <div className="glass-panel rounded-xl p-4 flex flex-col gap-4 shadow-2xl shadow-black/60">
          {/* Progress Mini */}
          <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
            <div 
              className="bg-[#5CCFFF] h-full rounded-full shadow-[0_0_10px_rgba(92,207,255,0.9)] transition-all duration-300" 
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex items-center justify-between">
            {/* Song Info Mini */}
            <div 
              onClick={() => setActiveScreen('now-playing')}
              className="flex flex-col max-w-[130px] cursor-pointer"
            >
              <span className="text-white font-bold text-sm truncate">{currentTrack.title}</span>
              <span className="text-white/60 text-xs truncate">{currentTrack.artist}</span>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center gap-5">
              <button 
                onClick={prevTrack}
                className="text-white/80 hover:text-white active:scale-90 transition-all"
                title="Previous"
              >
                <span className="material-symbols-outlined text-2xl">skip_previous</span>
              </button>

              <button 
                onClick={togglePlayPause}
                className="bg-[#005c99] size-12 rounded-full flex items-center justify-center shadow-lg shadow-[#005c99]/30 text-white hover:scale-105 active:scale-95 transition-all"
                title={isPlaying ? "Pause" : "Play"}
              >
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {isPlaying ? 'pause' : 'play_arrow'}
                </span>
              </button>

              <button 
                onClick={nextTrack}
                className="text-white/80 hover:text-white active:scale-90 transition-all"
                title="Next"
              >
                <span className="material-symbols-outlined text-2xl">skip_next</span>
              </button>
            </div>

            {/* Utilities */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setActiveScreen('now-playing')}
                className="text-[#5CCFFF] transition-colors p-1"
                title="Lyrics active"
              >
                <span className="material-symbols-outlined text-xl">lyrics</span>
              </button>

              <button 
                onClick={() => setActiveScreen('library')}
                className="text-white/50 hover:text-white transition-colors p-1"
                title="Queue"
              >
                <span className="material-symbols-outlined text-xl">list</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
