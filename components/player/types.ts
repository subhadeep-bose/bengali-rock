export type Track = {
  id: string;
  title: string;
  artist: string;
  film: string;
  year: number;
  /** Fallback duration in seconds, used until the player reports the real one. */
  duration: number;
  videoId: string;
};

export type Playlist = {
  id: string;
  name: string;
  tracks: Track[];
};
