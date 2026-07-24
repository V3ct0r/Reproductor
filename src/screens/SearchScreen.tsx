import React, { useState } from 'react';
import { useAudio } from '../context/AudioContext';
import { MOCK_TRACKS, RECOMMENDED_ARTISTS, TRENDING_SEARCHES, CURRENT_USER } from '../data/mockData';

export const SearchScreen: React.FC = () => {
  const { playTrack, currentTrack, isPlaying, togglePlayPause, setActiveScreen } = useAudio();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('All');

  const filters = ['All', 'Artists', 'Genres', 'Titles', 'Albums'];

  // Filter tracks based on searchQuery
  const filteredTracks = MOCK_TRACKS.filter(track => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    if (selectedFilter === 'Artists') return track.artist.toLowerCase().includes(query);
    if (selectedFilter === 'Genres') return track.genre.toLowerCase().includes(query);
    if (selectedFilter === 'Titles') return track.title.toLowerCase().includes(query);
    if (selectedFilter === 'Albums') return track.album.toLowerCase().includes(query);
    return (
      track.title.toLowerCase().includes(query) ||
      track.artist.toLowerCase().includes(query) ||
      track.genre.toLowerCase().includes(query)
    );
  });

  return (
    <div className="flex flex-col min-h-screen pb-36 max-w-md mx-auto bg-[#101a28] text-white">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[#101a28]/90 backdrop-blur-md px-4 pt-6 pb-2">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold tracking-tight">Search</h1>
          <button 
            onClick={() => setActiveScreen('profile')}
            className="size-10 rounded-full overflow-hidden border-2 border-[#005c99]/40 hover:border-[#005c99] transition-colors"
          >
            <img 
              src={CURRENT_USER.avatarUrl} 
              alt="User Profile" 
              className="w-full h-full object-cover" 
            />
          </button>
        </div>

        {/* Search Input */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#005c99] transition-colors">
            <span className="material-symbols-outlined text-xl">search</span>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Artists, songs, or podcasts"
            className="block w-full pl-11 pr-10 py-3 bg-[#1c2a3d] border border-white/5 rounded-xl focus:ring-2 focus:ring-[#005c99] text-base placeholder-slate-400 focus:outline-none transition-all"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          )}
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 py-4 overflow-x-auto hide-scrollbar">
          {filters.map((filter) => {
            const isSelected = selectedFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full px-5 text-sm font-semibold transition-all active:scale-95 ${
                  isSelected
                    ? 'bg-[#005c99] text-white shadow-lg shadow-[#005c99]/20'
                    : 'bg-[#1c2a3d] text-slate-300 hover:bg-slate-700'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </header>

      <main className="px-4 space-y-8 mt-2">
        {/* Trending Searches */}
        {!searchQuery && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Trending Searches</h3>
              <button 
                onClick={() => setSearchQuery('')} 
                className="text-[#005c99] text-sm font-semibold hover:underline"
              >
                Clear all
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {TRENDING_SEARCHES.map((tag, idx) => (
                <div
                  key={tag}
                  onClick={() => setSearchQuery(tag)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer transition-all active:scale-95 border ${
                    idx === 0
                      ? 'bg-[#005c99]/20 border-[#005c99]/40 text-white hover:bg-[#005c99]/30'
                      : 'bg-[#1c2a3d] border-transparent text-slate-200 hover:bg-slate-700'
                  }`}
                >
                  {idx === 0 && (
                    <span className="material-symbols-outlined text-sm text-[#005c99]">trending_up</span>
                  )}
                  <span className="text-sm font-medium">{tag}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Discover Artists (Circular) */}
        <section>
          <h3 className="text-lg font-bold mb-4">Discover Artists</h3>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
            {RECOMMENDED_ARTISTS.map((artist) => (
              <div 
                key={artist.id}
                onClick={() => setSearchQuery(artist.name)}
                className="flex flex-col items-center gap-2 min-w-[80px] cursor-pointer group"
              >
                <div className="size-20 rounded-full bg-[#1c2a3d] overflow-hidden ring-2 ring-transparent group-hover:ring-[#005c99] transition-all p-0.5">
                  <img
                    src={artist.avatarUrl}
                    alt={artist.name}
                    className="w-full h-full rounded-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <span className="text-xs font-semibold text-center truncate w-full text-slate-200 group-hover:text-[#005c99]">
                  {artist.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Popular Songs / Search Results */}
        <section className="pb-10">
          <h3 className="text-lg font-bold mb-4">
            {searchQuery ? `Results for "${searchQuery}"` : 'Popular Songs'}
          </h3>

          <div className="space-y-3">
            {filteredTracks.length === 0 ? (
              <div className="py-8 text-center text-slate-400">
                <span className="material-symbols-outlined text-4xl mb-2">search_off</span>
                <p>No songs found matching your search</p>
              </div>
            ) : (
              filteredTracks.map((track) => {
                const isSelected = currentTrack?.id === track.id;
                return (
                  <div
                    key={track.id}
                    onClick={() => {
                      if (isSelected) togglePlayPause();
                      else playTrack(track);
                    }}
                    className="flex items-center gap-4 p-2.5 rounded-xl hover:bg-[#1c2a3d]/70 transition-colors cursor-pointer group border border-transparent hover:border-white/5"
                  >
                    <div className="relative size-14 rounded-lg overflow-hidden bg-[#005c99]/20 flex-shrink-0">
                      <img
                        src={track.coverUrl}
                        alt={track.title}
                        className="w-full h-full object-cover"
                      />
                      <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity ${
                        isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}>
                        <span className="material-symbols-outlined text-white text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                          {isSelected && isPlaying ? 'pause' : 'play_arrow'}
                        </span>
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-base truncate text-white group-hover:text-[#005c99] transition-colors">
                        {track.title}
                      </h4>
                      <p className="text-sm text-slate-400 truncate mt-0.5">
                        {track.artist} • {Math.floor(track.duration / 60)}:{Math.floor(track.duration % 60) < 10 ? '0' : ''}{Math.floor(track.duration % 60)}
                      </p>
                    </div>

                    <button className="text-slate-400 hover:text-[#005c99] p-2 transition-colors">
                      <span className="material-symbols-outlined">more_horiz</span>
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </section>
      </main>
    </div>
  );
};
