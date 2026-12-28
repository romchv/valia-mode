"use client";

import { useEffect, useState } from "react";
import { WEDDING_DATE_UTC } from "@/lib/content";

export type Countdown = { days: string; hours: string; mins: string; secs: string };

const pad = (n: number) => String(n).padStart(2, "0");

function compute(now: number): Countdown {
  const d = Math.max(0, WEDDING_DATE_UTC - now);
  return {
    days: String(Math.floor(d / 864e5)),
    hours: pad(Math.floor(d / 36e5) % 24),
    mins: pad(Math.floor(d / 6e4) % 60),
    secs: pad(Math.floor(d / 1e3) % 60),
  };
}

/**
 * Time left until the ceremony, updated every second.
 * Returns null on the server and during hydration so both render the same thing.
 */
export function useCountdown(): Countdown | null {
  const [value, setValue] = useState<Countdown | null>(null);
  useEffect(() => {
    const tick = () => setValue(compute(Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return value;
}
