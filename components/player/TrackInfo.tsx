import type { Track } from "./types";

type Props = {
  track: Track | null;
  titleClassName: string;
  artistClassName: string;
};

export default function TrackInfo({ track, titleClassName, artistClassName }: Props) {
  if (!track) {
    return (
      <div className="min-w-0">
        <p className={`${titleClassName} truncate text-white/70`}>No track loaded</p>
        <p className={`${artistClassName} truncate`}>Add one in components/player/tracks.ts</p>
      </div>
    );
  }

  return (
    <div className="min-w-0">
      <p className={`${titleClassName} truncate text-white`}>{track.title}</p>
      <p className={`${artistClassName} truncate`}>
        {track.artist}
        {track.film ? ` · ${track.film}` : ""}
      </p>
    </div>
  );
}
