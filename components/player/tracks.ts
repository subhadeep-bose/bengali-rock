import type { Playlist } from "./types";

/**
 * ADDING A SONG IS A ONE-LINE CHANGE. Add an object to the relevant
 * playlist's `tracks` array:
 *
 *   { id: "unique-id", title: "Song title", artist: "Artist", film: "",
 *     year: 2008, duration: 240, videoId: "YOUTUBE_VIDEO_ID" },
 *
 * IMPORTANT — per your instructions, I have not added any real songs here.
 * Only add videos you have the right to use, or that stream from the
 * rights holder's own YouTube upload with embedding enabled. If you ask me
 * to add a specific track later and I think it's likely copyrighted, I'll
 * flag that before adding it rather than adding it silently.
 *
 * The three playlists below are named but empty — the player renders a
 * graceful "no track loaded" state until you fill in at least one.
 */
export const playlists: Playlist[] = [
  {
    id: "campus-rock",
    name: "Campus Rock",
    tracks: [
      // { id: "campus-rock-1", title: "", artist: "", film: "", year: 2008, duration: 240, videoId: "" },
    ],
  },
  {
    id: "late-night-lofi",
    name: "Late Night",
    tracks: [
      // { id: "late-night-1", title: "", artist: "", film: "", year: 2008, duration: 240, videoId: "" },
    ],
  },
  {
    id: "monsoon-mixtape",
    name: "Monsoon Mixtape",
    tracks: [
      // { id: "monsoon-1", title: "", artist: "", film: "", year: 2008, duration: 240, videoId: "" },
    ],
  },
];
