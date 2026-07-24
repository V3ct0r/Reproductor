import React from 'react';
import { useAudio } from '../context/AudioContext';

export const NowPlayingScreen: React.FC = () => {
  const { 
    currentTrack, 
    isPlaying, 
    togglePlayPause, 
    currentTime, 
    duration, 
    seekTo, 
    nextTrack, 
    prevTrack, 
    likedTrackIds, 
    toggleLikeTrack,
    isShuffle,
    toggleShuffle,
    isRepeat,
    toggleRepeat,
    setActiveScreen,
    setShowLyrics
  } = useAudio();

  const isLiked = likedTrackIds.has(currentTrack.id);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const progressPercent = Math.min(100, Math.max(0, (currentTime / (duration || 1)) * 100));

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    seekTo(newTime);
  };

  return (
    <div className="relative mx-auto max-w-[430px] min-h-screen flex flex-col justify-between bg-glow text-white overflow-hidden select-none">
      {/* Top Navigation Bar */}
      <header className="flex items-center justify-between px-6 pt-10 pb-4 z-10">
        <button 
          onClick={() => setActiveScreen('home')}
          className="flex items-center justify-center size-10 rounded-full bg-white/5 hover:bg-white/10 active:scale-95 transition-all"
          title="Minimize"
        >
          <span className="material-symbols-outlined text-2xl">expand_more</span>
        </button>

        <div className="text-center flex flex-col items-center">
          <p className="text-[10px] uppercase tracking-widest text-[#005c99] font-bold">
            Playing from Playlist
          </p>
          <h1 className="text-sm font-semibold opacity-90 truncate max-w-[200px]">
            Electronic Essentials
          </h1>
        </div>

        <button 
          onClick={() => setActiveScreen('library')}
          className="flex items-center justify-center size-10 rounded-full bg-white/5 hover:bg-white/10 active:scale-95 transition-all"
          title="Menu"
        >
          <span className="material-symbols-outlined text-2xl">more_horiz</span>
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col px-8 justify-center gap-8 py-4 z-10">
        {/* Album Art Section */}
        <div className="relative w-full aspect-square group">
          <div className="absolute inset-0 bg-[#005c99]/25 blur-3xl rounded-full scale-90 translate-y-6" />
          <div 
            className="relative w-full h-full rounded-2xl overflow-hidden album-shadow bg-cover bg-center border border-white/10 transition-transform duration-500 group-hover:scale-[1.02]"
            style={{ backgroundImage: `url("${currentTrack.coverUrl}")` }}
          />
        </div>

        {/* Track Metadata */}
        <div className="flex items-center justify-between gap-4 mt-2">
          <div className="truncate">
            <h2 className="text-3xl font-bold tracking-tight truncate text-white">
              {currentTrack.title}
            </h2>
            <p className="text-lg text-[#005c99] font-medium mt-1">
              {currentTrack.artist}
            </p>
          </div>

          <button 
            onClick={() => toggleLikeTrack(currentTrack.id)}
            className={`flex items-center justify-center size-12 rounded-full border border-white/10 hover:bg-white/10 transition-all active:scale-90 ${
              isLiked ? 'text-red-500 border-red-500/30 bg-red-500/10' : 'text-white'
            }`}
            title="Like track"
          >
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: isLiked ? "'FILL' 1" : "'FILL' 0" }}>
              favorite
            </span>
          </button>
        </div>

        {/* Progress & Controls Section */}
        <div className="flex flex-col gap-6">
          {/* Progress Slider */}
          <div className="flex flex-col gap-2">
            <div className="relative w-full flex items-center">
              <input
                type="range"
                min="0"
                max={duration || 100}
                value={currentTime}
                onChange={handleSliderChange}
                className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-[#005c99] focus:outline-none"
              />
            </div>
            <div className="flex justify-between text-[11px] font-bold tracking-wider text-slate-400 uppercase">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Playback Controls */}
          <div className="flex items-center justify-between px-2">
            <button 
              onClick={toggleShuffle}
              className={`transition-colors active:scale-90 ${isShuffle ? 'text-[#005c99]' : 'text-slate-400 hover:text-white'}`}
              title="Shuffle"
            >
              <span className="material-symbols-outlined text-2xl">shuffle</span>
            </button>

            <div className="flex items-center gap-8">
              <button 
                onClick={prevTrack}
                className="text-white hover:text-[#005c99] transition-colors active:scale-90"
                title="Previous"
              >
                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  skip_previous
                </span>
              </button>

              <button 
                onClick={togglePlayPause}
                className="size-20 flex items-center justify-center rounded-full bg-[#005c99] text-white shadow-xl shadow-[#005c99]/30 hover:scale-105 active:scale-95 transition-all"
                title={isPlaying ? "Pause" : "Play"}
              >
                <span className="material-symbols-outlined text-5xl translate-x-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {isPlaying ? 'pause' : 'play_arrow'}
                </span>
              </button>

              <button 
                onClick={nextTrack}
                className="text-white hover:text-[#005c99] transition-colors active:scale-90"
                title="Next"
              >
                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  skip_next
                </span>
              </button>
            </div>

            <button 
              onClick={toggleRepeat}
              className={`transition-colors active:scale-90 ${isRepeat ? 'text-[#005c99]' : 'text-slate-400 hover:text-white'}`}
              title="Repeat"
            >
              <span className="material-symbols-outlined text-2xl">repeat</span>
            </button>
          </div>
        </div>
      </main>

      {/* Bottom Toolbar / Utility */}
      <footer className="px-8 pb-10 pt-2 z-10">
        <div className="flex items-center justify-between px-6 py-3.5 bg-white/5 border border-white/10 rounded-2xl ios-blur">
          <button 
            onClick={() => {
              setShowLyrics(true);
              setActiveScreen('lyrics');
            }}
            className="flex flex-col items-center gap-1 text-slate-300 hover:text-[#005c99] active:scale-95 transition-colors"
            title="Lyrics"
          >
            <span className="material-symbols-outlined text-xl">lyrics</span>
          </button>

          <div className="h-4 w-px bg-white/10" />

          <button 
            className="flex flex-col items-center gap-1 text-slate-300 hover:text-[#005c99] active:scale-95 transition-colors"
            title="Airplay / Devices"
          >
            <span className="material-symbols-outlined text-xl">airplay</span>
          </button>

          <div className="h-4 w-px bg-white/10" />

          <button 
            onClick={() => setActiveScreen('library')}
            className="flex flex-col items-center gap-1 text-slate-300 hover:text-[#005c99] active:scale-95 transition-colors"
            title="Queue"
          >
            <span className="material-symbols-outlined text-xl">format_list_bulleted</span>
          </button>
        </div>

        {/* iOS Indicator */}
        <div className="mt-6 flex justify-center">
          <div className="w-32 h-1.5 bg-white/10 rounded-full" />
        </div>
      </footer>
    </div>
  );
};
