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

export default function MobilePlayer({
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
    <div className="flex w-full flex-col gap-3 rounded-[26px] border border-white/10 bg-gradient-to-b from-white/[0.15] to-white/[0.055] p-4 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-3xl backdrop-saturate-[1.7] sm:hidden">
      <div className="flex items-center gap-3">
        <div
          ref={vinylSlotRef}
          className="relative h-16 w-16 shrink-0 self-start rounded-full bg-black/30 ring-1 ring-white/10"
        />
        <TrackInfo
          track={track}
          titleClassName="text-[15px] font-semibold"
          artistClassName="text-[12.5px] text-white/70"
        />
      </div>

      <SeekBar
        currentTime={currentTime}
        duration={effectiveDuration}
        onScrub={onSeek}
        disabled={!track}
      />

      <div className="flex items-center justify-between">
        <span className="w-16 text-[10.5px] tabular-nums text-white/50">
          {formatTime(currentTime)} / {formatTime(effectiveDuration)}
        </span>
        <Transport
          isPlaying={isPlaying}
          disabled={!track}
          onPrev={onPrev}
          onTogglePlay={onTogglePlay}
          onNext={onNext}
          variant="mobile"
        />
        <span className="w-16" aria-hidden="true" />
      </div>
    </div>
  );
}
