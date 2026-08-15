import type { Track } from "./types";
import SeekBar from "./SeekBar";
import Transport from "./Transport";
import TrackInfo from "./TrackInfo";
import { formatTime } from "./format";

type Props = {
  track: Track | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSeek: (fraction: number) => void;
  vinylSlotRef: React.RefObject<HTMLDivElement | null>;
};

export default function DesktopPlayer({
  track,
  isPlaying,
  currentTime,
  duration,
  onTogglePlay,
  onNext,
  onPrev,
  onSeek,
  vinylSlotRef,
}: Props) {
  const effectiveDuration = duration || track?.duration || 0;

  return (
    <div className="hidden w-full items-center gap-4 rounded-full border border-white/10 bg-gradient-to-b from-white/[0.15] to-white/[0.055] p-3 pr-5 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-3xl backdrop-saturate-[1.7] sm:flex">
      {/* Layout-only placeholder — the real, visible YT player is
          positioned over this by VideoStage. self-start guards against
          flex's default align-items:stretch. */}
      <div
        ref={vinylSlotRef}
        className="relative h-20 w-20 shrink-0 self-start rounded-full bg-black/30 ring-1 ring-white/10"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <TrackInfo
          track={track}
          titleClassName="text-[15px] font-semibold"
          artistClassName="text-[12.5px] text-white/70"
        />
        <SeekBar
          currentTime={currentTime}
          duration={effectiveDuration}
          onScrub={onSeek}
          disabled={!track}
        />
        <div className="flex items-center justify-between text-[10.5px] tabular-nums text-white/50">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(effectiveDuration)}</span>
        </div>
      </div>

      <Transport
        isPlaying={isPlaying}
        disabled={!track}
        onPrev={onPrev}
        onTogglePlay={onTogglePlay}
        onNext={onNext}
        variant="desktop"
      />
    </div>
  );
}
