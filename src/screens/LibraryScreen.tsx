import React, { useState } from 'react';
import { useAudio } from '../context/AudioContext';
import { Playlist, Track } from '../types';

export const LibraryScreen: React.FC = () => {
  const { playlists, playTrack, setActiveScreen, createPlaylist, currentTrack, isPlaying, togglePlayPause } = useAudio();
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    createPlaylist(newTitle.trim(), newDesc.trim());
    setNewTitle('');
    setNewDesc('');
    setIsModalOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen pb-36 max-w-md mx-auto bg-[#111317] text-white">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-[#111317]/90 backdrop-blur-md border-b border-slate-800">
        <div className="flex items-center px-4 py-4 justify-between w-full">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => {
                if (selectedPlaylist) setSelectedPlaylist(null);
                else setActiveScreen('home');
              }}
              className="text-white hover:text-[#005c99] transition-colors"
            >
              <span className="material-symbols-outlined text-2xl">chevron_left</span>
            </button>
            <h1 className="text-xl font-extrabold tracking-tight">
              {selectedPlaylist ? selectedPlaylist.title.toUpperCase() : 'MY PLAYLISTS'}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setActiveScreen('search')}
              className="text-white hover:text-[#005c99] transition-colors"
            >
              <span className="material-symbols-outlined text-2xl">search</span>
            </button>
            <button className="text-white hover:text-[#005c99] transition-colors">
              <span className="material-symbols-outlined text-2xl">more_vert</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto px-4 pt-6">
        {selectedPlaylist ? (
          /* Playlist Detail View */
          <div className="space-y-6">
            <div className="flex items-center gap-4 bg-[#1E2024] p-4 rounded-2xl border border-white/5">
              <div 
                className="size-24 rounded-xl bg-cover bg-center shadow-lg border border-white/10" 
                style={{ backgroundImage: `url("${selectedPlaylist.coverUrl}")` }} 
              />
              <div className="flex-1 min-w-0">
                <h2 className="text-xl font-bold text-white truncate">{selectedPlaylist.title}</h2>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">{selectedPlaylist.description}</p>
                <p className="text-xs text-[#005c99] font-bold mt-2">{selectedPlaylist.trackCount} tracks</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Tracklist</h3>
              <button 
                onClick={() => {
                  if (selectedPlaylist.tracks.length > 0) {
                    playTrack(selectedPlaylist.tracks[0]);
                  }
                }}
                className="flex items-center gap-2 bg-[#005c99] px-4 py-2 rounded-full text-xs font-bold shadow-lg active:scale-95 transition-all"
              >
                <span className="material-symbols-outlined text-base">play_arrow</span>
                Play All
              </button>
            </div>

            <div className="space-y-3">
              {selectedPlaylist.tracks.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  <span className="material-symbols-outlined text-4xl mb-2">music_note</span>
                  <p>No tracks added to this playlist yet.</p>
                </div>
              ) : (
                selectedPlaylist.tracks.map((track: Track) => {
                  const isSelected = currentTrack?.id === track.id;
                  return (
                    <div 
                      key={track.id}
                      onClick={() => {
                        if (isSelected) togglePlayPause();
                        else playTrack(track);
                      }}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-[#1E2024]/50 border border-white/5 hover:border-[#005c99]/40 cursor-pointer group transition-all"
                    >
                      <img src={track.coverUrl} alt={track.title} className="size-12 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm text-white group-hover:text-[#005c99] truncate">{track.title}</p>
                        <p className="text-xs text-slate-400 truncate mt-0.5">{track.artist}</p>
                      </div>
                      <button className="text-[#005c99] p-2">
                        <span className="material-symbols-outlined">
                          {isSelected && isPlaying ? 'pause_circle' : 'play_circle'}
                        </span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        ) : (
          /* Collection Overview Grid */
          <div>
            {/* Create New Playlist Button */}
            <div className="mb-8">
              <button 
                onClick={() => setIsModalOpen(true)}
                className="w-full flex items-center gap-4 p-4 rounded-2xl bg-[#1E2024] border border-slate-800 transition-all hover:border-[#005c99]/50 active:scale-[0.98] create-button-glow group"
              >
                <div className="flex items-center justify-center size-12 rounded-xl bg-[#005c99] text-white shadow-lg group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-3xl font-bold">add</span>
                </div>
                <div className="text-left">
                  <p className="text-base font-bold leading-tight group-hover:text-[#005c99] transition-colors">Create New Playlist</p>
                  <p className="text-sm text-slate-400">Start building your next vibe</p>
                </div>
              </button>
            </div>

            {/* Section Header */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">
                Your Collection
              </h2>
              <span className="text-xs font-medium text-[#005c99]">Sort by: Recent</span>
            </div>

            {/* Playlist Grid */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-6">
              {playlists.map((pl) => (
                <div 
                  key={pl.id} 
                  onClick={() => setSelectedPlaylist(pl)}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-square w-full mb-3 overflow-hidden rounded-xl playlist-card-shadow border border-slate-800">
                    <div 
                      className="absolute inset-0 bg-center bg-cover transition-transform duration-500 group-hover:scale-105" 
                      style={{ backgroundImage: `url("${pl.coverUrl}")` }} 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    
                    <div className="absolute bottom-2 right-2 opacity-90 group-hover:opacity-100 transition-opacity">
                      <div className="size-9 rounded-full bg-[#005c99] flex items-center justify-center text-white backdrop-blur-sm shadow-lg group-hover:scale-105 transition-transform">
                        <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                          play_arrow
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-base font-bold truncate text-white group-hover:text-[#005c99] transition-colors">{pl.title}</p>
                    <p className="text-sm text-slate-400 font-medium">{pl.trackCount} tracks</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Modal for Creating New Playlist */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <div className="bg-[#1E2024] border border-white/10 rounded-2xl p-6 w-full max-w-sm shadow-2xl animate-fade-in">
            <h3 className="text-xl font-bold text-white mb-2">New Playlist</h3>
            <p className="text-xs text-slate-400 mb-4">Give your playlist a title and vibe description.</p>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Playlist Name</label>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., Midnight Synth Chill"
                  className="w-full bg-[#111317] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#005c99]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Description</label>
                <textarea 
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Describe the vibe..."
                  rows={2}
                  className="w-full bg-[#111317] border border-slate-700 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-[#005c99]"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-700 text-sm font-semibold text-slate-300 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-2.5 rounded-xl bg-[#005c99] text-sm font-semibold text-white shadow-lg hover:bg-[#0070bb]"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
