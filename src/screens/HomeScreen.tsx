import React, { useState } from 'react';
import { useAudio } from '../context/AudioContext';
import { MOCK_TRACKS, MOCK_GENRES, RECOMMENDED_ARTISTS, CURRENT_USER } from '../data/mockData';

export const HomeScreen: React.FC = () => {
  const { playTrack, currentTrack, isPlaying, togglePlayPause, setActiveScreen } = useAudio();
  const [hasUnreadNotifications, setHasUnreadNotifications] = useState(true);

  return (
    <div className="flex flex-col min-h-screen pb-36 max-w-md mx-auto bg-[#101a28] text-white">
      {/* Top App Bar */}
      <header className="flex items-center justify-between px-6 pt-8 pb-4 sticky top-0 z-20 bg-[#101a28]/90 backdrop-blur-md">
        <div 
          onClick={() => setActiveScreen('profile')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="size-10 rounded-full bg-[#005c99]/20 p-0.5 border border-[#005c99]/40 group-hover:border-[#005c99] transition-colors">
            <div 
              className="w-full h-full rounded-full bg-cover bg-center" 
              style={{ backgroundImage: `url("${CURRENT_USER.avatarUrl}")` }} 
            />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Welcome back</p>
            <h2 className="text-lg font-bold leading-tight group-hover:text-[#005c99] transition-colors">{CURRENT_USER.name}</h2>
          </div>
        </div>

        <button 
          onClick={() => setHasUnreadNotifications(!hasUnreadNotifications)}
          className="relative p-2 text-slate-400 hover:text-[#005c99] transition-colors rounded-full hover:bg-white/5 active:scale-95"
          title="Notifications"
        >
          <span className="material-symbols-outlined text-2xl">notifications</span>
          {hasUnreadNotifications && (
            <span className="absolute top-2 right-2 size-2 bg-[#005c99] rounded-full border-2 border-[#101a28]" />
          )}
        </button>
      </header>

      {/* Search Bar Input */}
      <div className="px-6 py-2">
        <div 
          onClick={() => setActiveScreen('search')} 
          className="relative group cursor-pointer"
        >
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-hover:text-[#005c99] transition-colors">
            <span className="material-symbols-outlined text-xl">search</span>
          </div>
          <input
            readOnly
            type="text"
            placeholder="Search for songs, artists, or podcasts"
            className="block w-full h-12 pl-11 pr-4 bg-[#1F2937]/50 border border-white/5 rounded-2xl text-sm text-white placeholder:text-slate-400 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#005c99]/50 transition-all"
          />
        </div>
      </div>

      {/* Recently Played Section */}
      <section className="mt-6">
        <div className="flex items-center justify-between px-6 mb-4">
          <h3 className="text-xl font-bold tracking-tight">Recently Played</h3>
          <button 
            onClick={() => setActiveScreen('library')} 
            className="text-xs font-semibold text-[#005c99] uppercase tracking-wider hover:underline"
          >
            See all
          </button>
        </div>

        <div className="flex overflow-x-auto hide-scrollbar px-6 gap-5 snap-x">
          {MOCK_TRACKS.slice(0, 4).map((track) => {
            const isSelected = currentTrack?.id === track.id;
            return (
              <div 
                key={track.id} 
                onClick={() => {
                  if (isSelected) {
                    togglePlayPause();
                  } else {
                    playTrack(track);
                  }
                }}
                className="min-w-[160px] snap-start group cursor-pointer"
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-3 shadow-lg group-hover:shadow-[#005c99]/30 transition-all border border-white/5">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105" 
                    style={{ backgroundImage: `url("${track.coverUrl}")` }} 
                  />
                  <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-all ${
                    isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}>
                    <div className="size-11 bg-[#005c99] rounded-full flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                      <span className="material-symbols-outlined text-white text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                        {isSelected && isPlaying ? 'pause' : 'play_arrow'}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="font-bold text-sm truncate text-white group-hover:text-[#005c99] transition-colors">{track.title}</p>
                <p className="text-xs text-slate-400 font-medium truncate mt-0.5">{track.artist}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Top Genres Grid */}
      <section className="mt-10 px-6">
        <h3 className="text-xl font-bold tracking-tight mb-4">Explore Genres</h3>
        <div className="grid grid-cols-2 gap-4">
          {MOCK_GENRES.map((genre) => (
            <div 
              key={genre.id} 
              onClick={() => setActiveScreen('search')}
              className="relative h-24 rounded-2xl overflow-hidden group cursor-pointer border border-white/5 shadow-md"
            >
              <div className="absolute inset-0 bg-[#005c99]/40 mix-blend-multiply group-hover:bg-[#005c99]/20 transition-all z-10" />
              <div 
                className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
                style={{ backgroundImage: `url("${genre.imageUrl}")` }} 
              />
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <span className="text-white font-bold text-lg tracking-tight drop-shadow-md group-hover:scale-105 transition-transform">
                  {genre.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended Artists Section */}
      <section className="mt-10 mb-6">
        <h3 className="text-xl font-bold tracking-tight px-6 mb-4">For You</h3>
        <div className="flex overflow-x-auto hide-scrollbar px-6 gap-6">
          {RECOMMENDED_ARTISTS.map((artist) => (
            <div 
              key={artist.id} 
              onClick={() => setActiveScreen('search')}
              className="flex flex-col items-center gap-2 group cursor-pointer flex-shrink-0"
            >
              <div className="size-20 rounded-full border-2 border-transparent group-hover:border-[#005c99] p-1 transition-all duration-300">
                <div 
                  className="w-full h-full rounded-full bg-cover bg-center shadow-inner group-hover:scale-105 transition-transform" 
                  style={{ backgroundImage: `url("${artist.avatarUrl}")` }} 
                />
              </div>
              <span className="text-xs font-bold text-center truncate w-20 text-slate-200 group-hover:text-[#005c99] transition-colors">
                {artist.name}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
