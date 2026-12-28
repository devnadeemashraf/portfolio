'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { orbForHour, phaseForHour, type Phase } from '@/lib/sky';

type SkyState = {
  /** Hour shown in the sky (0..24). Null until the client has a clock. */
  hour: number | null;
  /** The visitor's real hour. */
  now: number | null;
  phase: Phase | null;
  scrubbing: boolean;
  setHour: (h: number) => void;
  reset: () => void;
};

const Ctx = createContext<SkyState | null>(null);

const localHour = () => {
  const d = new Date();
  return d.getHours() + d.getMinutes() / 60;
};

function paint(h: number) {
  const el = document.documentElement;
  const o = orbForHour(h);
  el.dataset.phase = phaseForHour(h);
  el.dataset.orb = o.moon ? 'moon' : 'sun';
  el.style.setProperty('--orb-x', String(o.x));
  el.style.setProperty('--orb-y', String(o.y));
}

export function SkyProvider({ children }: { children: ReactNode }) {
  const [now, setNow] = useState<number | null>(null);
  const [override, setOverride] = useState<number | null>(null);

  useEffect(() => {
    // ?sky=19.5 opens the site at a given hour (shareable, and handy for testing).
    const q = Number(new URLSearchParams(window.location.search).get('sky'));
    if (q >= 0 && q < 24 && new URLSearchParams(window.location.search).has('sky')) setOverride(q);
    setNow(localHour());
    const id = setInterval(() => setNow(localHour()), 60_000);
    return () => clearInterval(id);
  }, []);

  const hour = override ?? now;

  useEffect(() => {
    if (hour !== null) paint(hour);
  }, [hour]);

  const setHour = useCallback((h: number) => setOverride(((h % 24) + 24) % 24), []);
  const reset = useCallback(() => setOverride(null), []);

  const value = useMemo<SkyState>(
    () => ({ hour, now, phase: hour === null ? null : phaseForHour(hour), scrubbing: override !== null, setHour, reset }),
    [hour, now, override, setHour, reset],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSky() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useSky outside SkyProvider');
  return v;
}
