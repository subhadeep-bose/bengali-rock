"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

export default function Clock() {
  // Starts null so the server-rendered markup and the first client render
  // match (server TZ/clock may differ) — filled in after mount.
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!now) {
    return <div className="text-sm font-medium tabular-nums text-white/80">&nbsp;</div>;
  }

  const parts = formatter.formatToParts(now);
  const hour = parts.find((p) => p.type === "hour")?.value ?? "";
  const minute = parts.find((p) => p.type === "minute")?.value ?? "";
  const period = parts.find((p) => p.type === "dayPeriod")?.value ?? "";

  return (
    <div className="flex items-baseline gap-0.5 text-sm font-medium tabular-nums text-white/85 [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]">
      <span>{hour}</span>
      <span className="animate-blink">:</span>
      <span>{minute}</span>
      <span className="ml-1 text-[11px] font-normal text-white/55">{period}</span>
    </div>
  );
}
