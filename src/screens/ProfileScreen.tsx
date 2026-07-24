import React, { useState } from 'react';
import { useAudio } from '../context/AudioContext';
import { CURRENT_USER, MOCK_TRACKS, TOP_ARTISTS_MONTH } from '../data/mockData';

export const ProfileScreen: React.FC = () => {
  const { playTrack, setActiveScreen, currentTrack, isPlaying, togglePlayPause } = useAudio();
  const [isLoggedOut, setIsLoggedOut] = useState(false);

  if (isLoggedOut) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen max-w-md mx-auto bg-[#132d39] text-white p-6 text-center">
        <span className="material-symbols-outlined text-6xl text-[#00aaff] mb-4">account_circle</span>
        <h2 className="text-2xl font-bold mb-2">Logged Out</h2>
        <p className="text-sm text-slate-300 mb-6">Log back in to access your playlists, history, and pro recommendations.</p>
        <button 
          onClick={() => setIsLoggedOut(false)}
          className="bg-[#00aaff] hover:bg-[#0080FF] text-white font-bold px-6 py-3 rounded-xl shadow-lg active:scale-95 transition-all"
        >
          Log Back In
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen pb-36 max-w-md mx-auto bg-[#132d39] text-white">
      {/* Top Header */}
      <header className="sticky top-0 z-30 flex items-center bg-[#132d39]/80 backdrop-blur-md p-4 pb-2 justify-between">
        <button 
          onClick={() => setActiveScreen('home')}
          className="text-white flex size-12 items-center justify-center cursor-pointer hover:text-[#00aaff] transition-colors"
        >
          <span className="material-symbols-outlined text-xl">arrow_back_ios_new</span>
        </button>

        <h2 className="text-white text-lg font-bold leading-tight flex-1 text-center font-display">
          Profile
        </h2>

        <div className="flex w-12 items-center justify-end">
          <button className="flex size-12 cursor-pointer items-center justify-center rounded-full bg-transparent text-white hover:text-[#00aaff] transition-colors">
            <span className="material-symbols-outlined">more_horiz</span>
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* Profile Header */}
        <div className="flex p-6">
          <div className="flex w-full flex-col gap-5 items-center">
            <div className="relative group">
              <div 
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-32 w-32 border-4 border-white dark:border-[#1b3a4b] shadow-xl ring-2 ring-[#00aaff]/30"
                style={{ backgroundImage: `url("${CURRENT_USER.avatarUrl}")` }}
              />
              <div className="absolute bottom-0 right-1 bg-[#00aaff] text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                Pro
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-1">
              <p className="text-white text-3xl font-extrabold leading-tight tracking-tight font-display">
                {CURRENT_USER.name}
              </p>
              <p className="text-[#00aaff]/80 text-sm font-medium font-body">
                {CURRENT_USER.role} • {CURRENT_USER.joinedDate}
              </p>
            </div>
          </div>
        </div>

        {/* Profile Stats */}
        <div className="px-6 py-2">
          <div className="flex gap-3 bg-[#1b3a4b] p-4 rounded-2xl shadow-md border border-white/5">
            <div className="flex flex-1 flex-col gap-0.5 items-center text-center">
              <p className="text-[#00aaff] tracking-tight text-2xl font-extrabold">{CURRENT_USER.followers}</p>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Followers</p>
            </div>
            <div className="w-px h-10 bg-white/10 self-center" />
            <div className="flex flex-1 flex-col gap-0.5 items-center text-center">
              <p className="text-[#00aaff] tracking-tight text-2xl font-extrabold">{CURRENT_USER.following}</p>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Following</p>
            </div>
            <div className="w-px h-10 bg-white/10 self-center" />
            <div className="flex flex-1 flex-col gap-0.5 items-center text-center">
              <p className="text-[#00aaff] tracking-tight text-2xl font-extrabold">{CURRENT_USER.playlistCount}</p>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Playlists</p>
            </div>
          </div>
        </div>

        {/* Recently Played Section */}
        <div className="mt-6">
          <div className="flex items-center justify-between px-6 pb-2">
            <h3 className="text-white text-xl font-bold font-display">Recently Played</h3>
            <span 
              onClick={() => setActiveScreen('library')}
              className="text-[#00aaff] text-xs font-bold cursor-pointer hover:underline uppercase tracking-wider"
            >
              View All
            </span>
          </div>

          <div className="flex overflow-x-auto hide-scrollbar px-6 py-2 gap-4">
            {MOCK_TRACKS.slice(1, 4).map((track) => {
              const isSelected = currentTrack?.id === track.id;
              return (
                <div 
                  key={track.id}
                  onClick={() => {
                    if (isSelected) togglePlayPause();
                    else playTrack(track);
                  }}
                  className="flex h-full flex-col gap-2 min-w-[130px] group cursor-pointer"
                >
                  <div 
                    className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl shadow-md group-hover:shadow-[#00aaff]/30 transition-all border border-white/5 relative overflow-hidden"
                    style={{ backgroundImage: `url("${track.coverUrl}")` }}
                  >
                    <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity ${
                      isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}>
                      <span className="material-symbols-outlined text-white text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                        {isSelected && isPlaying ? 'pause' : 'play_arrow'}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-white text-sm font-bold leading-none font-display mb-1 truncate group-hover:text-[#00aaff] transition-colors">
                      {track.title}
                    </p>
                    <p className="text-slate-400 text-xs font-medium truncate">{track.artist}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Artists this Month */}
        <div className="mt-6 px-6">
          <h3 className="text-white text-xl font-bold font-display mb-4">Top Artists this Month</h3>
          <div className="space-y-3">
            {TOP_ARTISTS_MONTH.map((artist) => (
              <div 
                key={artist.id}
                className="flex items-center gap-4 bg-[#1b3a4b]/60 p-3 rounded-2xl border border-white/5 hover:border-[#00aaff]/30 transition-all"
              >
                <div 
                  className="h-14 w-14 rounded-full bg-cover bg-center shadow-inner flex-shrink-0"
                  style={{ backgroundImage: `url("${artist.avatarUrl}")` }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-white font-bold font-display truncate">{artist.name}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{artist.playsThisWeek} plays this week</p>
                </div>
                <div className="text-[#00aaff] pr-2">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                    {artist.name === 'Luna Solis' ? 'trending_up' : 'bar_chart'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Settings / Menu List */}
        <div className="mt-8 px-6 space-y-3">
          <div className="flex items-center gap-4 p-4 bg-[#1b3a4b] rounded-2xl shadow-sm cursor-pointer hover:bg-white/5 transition-colors border border-white/5">
            <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#00aaff]/10 text-[#00aaff]">
              <span className="material-symbols-outlined">person</span>
            </div>
            <div className="flex-1 text-white font-semibold font-display">Account</div>
            <span className="material-symbols-outlined text-slate-400 text-sm">arrow_forward_ios</span>
          </div>

          <div className="flex items-center gap-4 p-4 bg-[#1b3a4b] rounded-2xl shadow-sm cursor-pointer hover:bg-white/5 transition-colors border border-white/5">
            <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#00aaff]/10 text-[#00aaff]">
              <span className="material-symbols-outlined">settings</span>
            </div>
            <div className="flex-1 text-white font-semibold font-display">Settings</div>
            <span className="material-symbols-outlined text-slate-400 text-sm">arrow_forward_ios</span>
          </div>

          <div className="flex items-center gap-4 p-4 bg-[#1b3a4b] rounded-2xl shadow-sm cursor-pointer hover:bg-white/5 transition-colors border border-white/5">
            <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#00aaff]/10 text-[#00aaff]">
              <span className="material-symbols-outlined">help_center</span>
            </div>
            <div className="flex-1 text-white font-semibold font-display">Help & Support</div>
            <span className="material-symbols-outlined text-slate-400 text-sm">arrow_forward_ios</span>
          </div>

          <div 
            onClick={() => setIsLoggedOut(true)}
            className="flex items-center gap-4 p-4 bg-[#1b3a4b] rounded-2xl shadow-sm cursor-pointer hover:bg-red-500/10 transition-colors border border-red-500/10"
          >
            <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-red-500/10 text-red-400">
              <span className="material-symbols-outlined">logout</span>
            </div>
            <div className="flex-1 text-red-400 font-semibold font-display">Log Out</div>
            <span className="material-symbols-outlined text-red-400/60 text-sm">arrow_forward_ios</span>
          </div>
        </div>
      </main>
    </div>
  );
};
