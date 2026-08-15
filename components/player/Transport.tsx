type Props = {
  isPlaying: boolean;
  disabled: boolean;
  onPrev: () => void;
  onTogglePlay: () => void;
  onNext: () => void;
  variant: "desktop" | "mobile";
};

export default function Transport({
  isPlaying,
  disabled,
  onPrev,
  onTogglePlay,
  onNext,
  variant,
}: Props) {
  const isMobile = variant === "mobile";
  const playSize = isMobile ? "h-[52px] w-[52px]" : "h-10 w-10";
  const sideSize = isMobile ? "h-11 w-11" : "h-8 w-8"; // 44px min tap target on mobile

  return (
    <div className={"flex items-center " + (isMobile ? "justify-center gap-6" : "gap-1")}>
      <button
        type="button"
        aria-label="Previous track"
        disabled={disabled}
        onClick={onPrev}
        className={`flex ${sideSize} items-center justify-center rounded-full text-white/70 transition hover:text-white disabled:opacity-30`}
      >
        <PrevIcon />
      </button>

      <button
        type="button"
        aria-label={isPlaying ? "Pause" : "Play"}
        disabled={disabled}
        onClick={onTogglePlay}
        className={`flex ${playSize} items-center justify-center rounded-full bg-gradient-to-b from-accent to-accent/80 text-black ring-1 ring-white/25 shadow-[0_10px_30px_-8px_var(--color-accent)] transition active:scale-95 disabled:opacity-30`}
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>

      <button
        type="button"
        aria-label="Next track"
        disabled={disabled}
        onClick={onNext}
        className={`flex ${sideSize} items-center justify-center rounded-full text-white/70 transition hover:text-white disabled:opacity-30`}
      >
        <NextIcon />
      </button>
    </div>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 h-4 w-4">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
    </svg>
  );
}

function PrevIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M6 6h2v12H6zM20 6L10 12l10 6z" />
    </svg>
  );
}

function NextIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M16 6h2v12h-2zM4 6l10 6-10 6z" />
    </svg>
  );
}
