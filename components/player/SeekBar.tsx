"use client";

import { useCallback, useRef, useState } from "react";

type Props = {
  currentTime: number;
  duration: number;
  onScrub: (fraction: number) => void;
  disabled?: boolean;
};

export default function SeekBar({ currentTime, duration, onScrub, disabled }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragFraction, setDragFraction] = useState<number | null>(null);

  const fractionFromEvent = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0) return 0;
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  }, []);

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (disabled) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragFraction(fractionFromEvent(e.clientX));
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (disabled || dragFraction === null) return;
    setDragFraction(fractionFromEvent(e.clientX));
  }

  function commitAndRelease(e: React.PointerEvent<HTMLDivElement>) {
    if (disabled || dragFraction === null) return;
    onScrub(fractionFromEvent(e.clientX));
    setDragFraction(null);
  }

  const activeFraction = dragFraction ?? (duration > 0 ? currentTime / duration : 0);
  const pct = Math.min(100, Math.max(0, activeFraction * 100));

  return (
    <div
      ref={trackRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={commitAndRelease}
      onPointerCancel={commitAndRelease}
      className={
        "group relative flex h-6 w-full touch-none items-center " +
        (disabled ? "cursor-default opacity-40" : "cursor-pointer")
      }
    >
      <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-white/15">
        <div
          className="h-full rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div
        className="pointer-events-none absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100"
        style={{ left: `${pct}%` }}
      />
    </div>
  );
}
