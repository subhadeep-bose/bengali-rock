"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { track as trackAnalyticsEvent } from "@vercel/analytics";
import { playlists } from "./tracks";
import DesktopPlayer from "./DesktopPlayer";
import MobilePlayer from "./MobilePlayer";
import PlaylistSwitcher from "./PlaylistSwitcher";
import VideoStage from "./VideoStage";

const YT_STATE = { ENDED: 0, PLAYING: 1, PAUSED: 2 } as const;

export default function PlayerRoot() {
  const [playlistIndex, setPlaylistIndex] = useState(0);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isApiReady, setIsApiReady] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const playerRef = useRef<YT.Player | null>(null);
  const isPlayingRef = useRef(isPlaying);
  const lastLoadedVideoIdRef = useRef<string | null>(null);
  const desktopSlotRef = useRef<HTMLDivElement>(null);
  const mobileSlotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  const playlist = playlists[playlistIndex] ?? playlists[0];
  const tracks = playlist?.tracks ?? [];
  const track = tracks[trackIndex] ?? null;

  const handleReady = useCallback((player: YT.Player) => {
    playerRef.current = player;
    setIsApiReady(true);
  }, []);

  const handleStateChange = useCallback(
    (state: number) => {
      if (state === YT_STATE.PLAYING) {
        setIsPlaying(true);
      } else if (state === YT_STATE.PAUSED) {
        setIsPlaying(false);
      } else if (state === YT_STATE.ENDED) {
        // Advance and keep isPlaying true so the next track autoplays.
        setTrackIndex((i) => (tracks.length ? (i + 1) % tracks.length : i));
      }
    },
    [tracks.length]
  );

  const handleError = useCallback(
    (code: number) => {
      // Videos get deleted or have embedding switched off after ship —
      // skip forward and log it rather than stalling the player.
      trackAnalyticsEvent("youtube_playback_error", {
        code,
        videoId: track?.videoId ?? "unknown",
      });
      setTrackIndex((i) => (tracks.length ? (i + 1) % tracks.length : i));
    },
    [track?.videoId, tracks.length]
  );

  const togglePlay = useCallback(() => {
    const player = playerRef.current;
    if (!player || !track) return;
    if (isPlaying) player.pauseVideo();
    else player.playVideo();
  }, [isPlaying, track]);

  const goToNext = useCallback(() => {
    if (!tracks.length) return;
    setTrackIndex((i) => (i + 1) % tracks.length);
  }, [tracks.length]);

  const goToPrev = useCallback(() => {
    if (!tracks.length) return;
    setTrackIndex((i) => (i - 1 + tracks.length) % tracks.length);
  }, [tracks.length]);

  const handleSeek = useCallback(
    (fraction: number) => {
      const player = playerRef.current;
      if (!player) return;
      const target = fraction * (duration || track?.duration || 0);
      player.seekTo(target, true);
      setCurrentTime(target);
    },
    [duration, track]
  );

  const handleSelectPlaylist = useCallback((index: number) => {
    setPlaylistIndex(index);
    setTrackIndex(0); // switching playlist restarts at track 1
  }, []);

  // Load the current track into the single shared YT.Player whenever it
  // changes (next/prev/auto-advance/playlist switch), without reloading on
  // a bare play/pause toggle.
  useEffect(() => {
    const player = playerRef.current;
    if (!isApiReady || !player || !track) return;
    if (lastLoadedVideoIdRef.current === track.videoId) return;
    lastLoadedVideoIdRef.current = track.videoId;

    if (isPlayingRef.current) {
      player.loadVideoById(track.videoId);
    } else {
      player.cueVideoById(track.videoId);
    }
    setCurrentTime(0);
    setDuration(track.duration || 0);
  }, [track, isApiReady]);

  // The IFrame API has no timeupdate event — poll while playing. ~2.5Hz
  // (400ms) matches the spin-progress cadence this UI is tuned for.
  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      const player = playerRef.current;
      if (!player) return;
      setCurrentTime(player.getCurrentTime());
      const reportedDuration = player.getDuration();
      if (reportedDuration > 0) setDuration(reportedDuration);
    }, 400);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-10 flex justify-center
        pb-[max(1rem,env(safe-area-inset-bottom))]
        pl-[max(1rem,env(safe-area-inset-left))]
        pr-[max(1rem,env(safe-area-inset-right))]"
    >
      <div className="flex w-full max-w-xl flex-col items-center gap-3">
        <PlaylistSwitcher
          playlists={playlists}
          activeId={playlist?.id ?? ""}
          onSelect={handleSelectPlaylist}
        />
        <DesktopPlayer
          track={track}
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          onTogglePlay={togglePlay}
          onNext={goToNext}
          onPrev={goToPrev}
          onSeek={handleSeek}
          vinylSlotRef={desktopSlotRef}
        />
        <MobilePlayer
          track={track}
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          onTogglePlay={togglePlay}
          onNext={goToNext}
          onPrev={goToPrev}
          onSeek={handleSeek}
          vinylSlotRef={mobileSlotRef}
        />
      </div>

      <VideoStage
        isPlaying={isPlaying}
        desktopSlotRef={desktopSlotRef}
        mobileSlotRef={mobileSlotRef}
        onReady={handleReady}
        onStateChange={handleStateChange}
        onError={handleError}
      />
    </div>
  );
}
