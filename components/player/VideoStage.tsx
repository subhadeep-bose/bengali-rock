"use client";

import { useEffect, useRef } from "react";
import { loadYouTubeIframeApi } from "./useYouTubeApi";

type Props = {
  isPlaying: boolean;
  desktopSlotRef: React.RefObject<HTMLDivElement | null>;
  mobileSlotRef: React.RefObject<HTMLDivElement | null>;
  onReady: (player: YT.Player) => void;
  onStateChange: (state: number) => void;
  onError: (code: number) => void;
};

const DESKTOP_QUERY = "(min-width: 640px)"; // Tailwind's `sm` breakpoint

/**
 * There is exactly ONE real YouTube iframe on the page — it's created once
 * here and never destroyed/recreated on track or breakpoint changes (that
 * would restart playback and violate YouTube's "don't hide/relaunch the
 * player" spirit). Instead this component repositions a fixed-position
 * wrapper to sit exactly over whichever vinyl slot (desktop pill or mobile
 * card) is currently visible, so there's always a real, visible, tappable
 * player — never a 1px/opacity-0 one.
 *
 * The rotation is applied to a wrapper INSIDE the fixed stage, not to the
 * stage itself, so the stage's own bounding box (used for positioning)
 * never changes shape mid-spin.
 */
export default function VideoStage({
  isPlaying,
  desktopSlotRef,
  mobileSlotRef,
  onReady,
  onStateChange,
  onError,
}: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YT.Player | null>(null);

  // Create the player exactly once for the lifetime of this page.
  useEffect(() => {
    let cancelled = false;

    loadYouTubeIframeApi().then((YTApi) => {
      if (cancelled || !mountRef.current) return;
      playerRef.current = new YTApi.Player(mountRef.current, {
        playerVars: {
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => onReady(event.target),
          onStateChange: (event) => onStateChange(event.data),
          onError: (event) => onError(event.data),
        },
      });
    });

    return () => {
      cancelled = true;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
    // Intentionally run once: onReady/onStateChange/onError are stable
    // enough callbacks from the parent for the lifetime of this stage.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the fixed stage glued to whichever vinyl slot is on screen.
  useEffect(() => {
    const desktopQuery = window.matchMedia(DESKTOP_QUERY);

    function reposition() {
      const stage = stageRef.current;
      if (!stage) return;
      const target = desktopQuery.matches ? desktopSlotRef.current : mobileSlotRef.current;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      stage.style.top = `${rect.top}px`;
      stage.style.left = `${rect.left}px`;
      stage.style.width = `${rect.width}px`;
      stage.style.height = `${rect.height}px`;
    }

    reposition();
    window.addEventListener("resize", reposition);
    desktopQuery.addEventListener("change", reposition);
    // Cheap safety net for layout shifts that don't fire a resize event.
    const intervalId = window.setInterval(reposition, 500);

    return () => {
      window.removeEventListener("resize", reposition);
      desktopQuery.removeEventListener("change", reposition);
      window.clearInterval(intervalId);
    };
  }, [desktopSlotRef, mobileSlotRef]);

  return (
    <div ref={stageRef} className="pointer-events-none fixed z-20 rounded-full">
      <div className="relative h-full w-full overflow-hidden rounded-full">
        <div
          className={isPlaying ? "h-full w-full animate-spin-vinyl" : "h-full w-full"}
          style={{ animationPlayState: isPlaying ? "running" : "paused" }}
        >
          {/* Crop the 16:9 video to fill the circle without hiding the
              player — width 178% is the exact scale that makes a 16:9
              source cover a 1:1 box (see the aspect-video gotcha). */}
          <div className="absolute left-1/2 top-1/2 h-full w-[178%] -translate-x-1/2 -translate-y-1/2 [&_iframe]:h-full [&_iframe]:w-full">
            <div ref={mountRef} className="pointer-events-auto h-full w-full" />
          </div>
        </div>
      </div>
      {/* Spindle hole — outside the rotating wrapper so it never itself
          spins, sitting on top so it reads as the vinyl's centre. */}
      <span className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-[15%] w-[15%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/70 ring-2 ring-white/40" />
    </div>
  );
}
