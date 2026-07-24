export type ScreenView = 'home' | 'search' | 'library' | 'profile' | 'now-playing' | 'lyrics';

export interface LyricLine {
  id: string;
  time: number; // in seconds
  text: string;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  audioUrl?: string;
  duration: number; // in seconds
  genre: string;
  lyrics?: LyricLine[];
  playsThisWeek?: number;
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  coverUrl: string;
  trackCount: number;
  tracks: Track[];
}

export interface Artist {
  id: string;
  name: string;
  avatarUrl: string;
  playsThisWeek?: number;
  badge?: string;
}

export interface UserProfile {
  name: string;
  role: string;
  avatarUrl: string;
  joinedDate: string;
  isPro: boolean;
  followers: string;
  following: string;
  playlistCount: number;
}
