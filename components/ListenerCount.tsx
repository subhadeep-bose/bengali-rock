"use client";

import { useEffect, useState } from "react";

// There's no backend wired up for real listener telemetry — this is a
// simulated, gently drifting count so the top bar isn't empty. Swap the
// interior of the effect for a real fetch/subscription when you have one.
function wobble(value: number) {
  const delta = Math.floor(Math.random() * 7) - 3; // -3..+3
  return Math.max(24, value + delta);
}

export default function ListenerCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    setCount(120 + Math.floor(Math.random() * 90));
    const id = window.setInterval(
      () => setCount((c) => (c === null ? c : wobble(c))),
      4000 + Math.random() * 3000
    );
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flex items-center gap-1.5 text-xs font-medium text-white/75 [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/70" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
      </span>
      <span className="tabular-nums">{count ?? "—"}</span>
      <span className="hidden text-white/55 sm:inline">listening now</span>
    </div>
  );
}
