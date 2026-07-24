import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Track, Playlist, ScreenView } from '../types';
import { MOCK_TRACKS, MOCK_PLAYLISTS } from '../data/mockData';

interface AudioContextType {
  currentTrack: Track;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  activeScreen: ScreenView;
  setActiveScreen: (screen: ScreenView) => void;
  playTrack: (track: Track) => void;
  togglePlayPause: () => void;
  seekTo: (seconds: number) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  likedTrackIds: Set<string>;
  toggleLikeTrack: (trackId: string) => void;
  isShuffle: boolean;
  toggleShuffle: () => void;
  isRepeat: boolean;
  toggleRepeat: () => void;
  playlists: Playlist[];
  createPlaylist: (title: string, description: string) => void;
  queue: Track[];
  addTrackToQueue: (track: Track) => void;
  showLyrics: boolean;
  setShowLyrics: (show: boolean) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tracks] = useState<Track[]>(MOCK_TRACKS);
  const [currentTrack, setCurrentTrack] = useState<Track>(MOCK_TRACKS[1]); // Midnight City default
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(105); // 1:45 in screenshot
  const [duration, setDuration] = useState<number>(243); // 4:03 in screenshot
  const [activeScreen, setActiveScreen] = useState<ScreenView>('home');
  const [likedTrackIds, setLikedTrackIds] = useState<Set<string>>(new Set(['track-1', 'track-2']));
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [isRepeat, setIsRepeat] = useState<boolean>(false);
  const [playlists, setPlaylists] = useState<Playlist[]>(MOCK_PLAYLISTS);
  const [queue, setQueue] = useState<Track[]>(MOCK_TRACKS);
  const [showLyrics, setShowLyrics] = useState<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize HTML5 Audio
  useEffect(() => {
    audioRef.current = new Audio();
    
    const audio = audioRef.current;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || currentTrack.duration);
    };

    const handleEnded = () => {
      nextTrack();
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
    };
  }, []);

  // Update audio source when currentTrack changes
  useEffect(() => {
    if (audioRef.current && currentTrack.audioUrl) {
      const wasPlaying = isPlaying;
      audioRef.current.src = currentTrack.audioUrl;
      setDuration(currentTrack.duration);
      
      if (wasPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        // preserve visual preview time if initialized paused
        audioRef.current.currentTime = currentTime;
      }
    }
  }, [currentTrack]);

  const togglePlayPause = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((e) => {
        console.warn("Audio playback blocked by browser or missing source, falling back to simulated playback timer", e);
        setIsPlaying(true);
      });
    }
  };

  // Fallback timer if audio standard play is prevented
  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            nextTrack();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, duration]);

  const playTrack = (track: Track) => {
    setCurrentTrack(track);
    setCurrentTime(0);
    setIsPlaying(true);
    if (audioRef.current && track.audioUrl) {
      audioRef.current.src = track.audioUrl;
      audioRef.current.play().catch(() => {});
    }
  };

  const seekTo = (seconds: number) => {
    setCurrentTime(seconds);
    if (audioRef.current) {
      audioRef.current.currentTime = seconds;
    }
  };

  const nextTrack = () => {
    const currentIndex = tracks.findIndex(t => t.id === currentTrack.id);
    let nextIndex = (currentIndex + 1) % tracks.length;
    if (isShuffle) {
      nextIndex = Math.floor(Math.random() * tracks.length);
    }
    playTrack(tracks[nextIndex]);
  };

  const prevTrack = () => {
    const currentIndex = tracks.findIndex(t => t.id === currentTrack.id);
    let prevIndex = (currentIndex - 1 + tracks.length) % tracks.length;
    playTrack(tracks[prevIndex]);
  };

  const toggleLikeTrack = (trackId: string) => {
    setLikedTrackIds(prev => {
      const next = new Set(prev);
      if (next.has(trackId)) {
        next.delete(trackId);
      } else {
        next.add(trackId);
      }
      return next;
    });
  };

  const toggleShuffle = () => setIsShuffle(prev => !prev);
  const toggleRepeat = () => setIsRepeat(prev => !prev);

  const createPlaylist = (title: string, description: string) => {
    const newPl: Playlist = {
      id: `pl-${Date.now()}`,
      title,
      description: description || "User created playlist",
      coverUrl: currentTrack.coverUrl,
      trackCount: 0,
      tracks: []
    };
    setPlaylists(prev => [newPl, ...prev]);
  };

  const addTrackToQueue = (track: Track) => {
    setQueue(prev => [...prev, track]);
  };

  return (
    <AudioContext.Provider value={{
      currentTrack,
      isPlaying,
      currentTime,
      duration,
      activeScreen,
      setActiveScreen,
      playTrack,
      togglePlayPause,
      seekTo,
      nextTrack,
      prevTrack,
      likedTrackIds,
      toggleLikeTrack,
      isShuffle,
      toggleShuffle,
      isRepeat,
      toggleRepeat,
      playlists,
      createPlaylist,
      queue,
      addTrackToQueue,
      showLyrics,
      setShowLyrics
    }}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
