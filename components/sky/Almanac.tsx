'use client';

import { useEffect, useRef, useState } from 'react';
import { useSky } from './SkyProvider';
import { PHASE_LABEL, clock, hourLabel, phaseAt, type Phase } from '@/lib/sky';
import { track } from '@/components/analytics/track';

type Place = { city: string; lat: number; lng: number; timeZone: string };
type Labels = { yourSky: string; dial: string; now: string };

/**
 * The almanac: one quiet strip. Your sky and my city's sky side by side, and a hairline you can drag
 * to move the hour. "Back to now" only appears once you've moved it.
 */
export function Almanac({ place, labels }: { place: Place; labels: Labels }) {
  const sky = useSky();
  const [mine, setMine] = useState<{ time: string; phase: Phase } | null>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setMine({ time: clock(d, place.timeZone), phase: phaseAt(d, place.lat, place.lng) });
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [place.lat, place.lng, place.timeZone]);

  const value = sky.hour ?? 18.5;
  const phase = sky.phase ? PHASE_LABEL[sky.phase] : '';

  return (
    <div className="almanac" data-scrubbing={sky.scrubbing || undefined}>
      <dl className="almanac-facts">
        <div>
          <dt>{labels.yourSky}</dt>
          <dd>
            <span className="fig" aria-live={sky.scrubbing ? 'off' : 'polite'}>{sky.hour === null ? '--:--' : hourLabel(sky.hour)}</span>
            <span className="phase">{phase}</span>
          </dd>
        </div>
        <div>
          <dt>{place.city}</dt>
          <dd>
            <span className="fig">{mine?.time ?? '--:--'}</span>
            <span className="phase">{mine ? PHASE_LABEL[mine.phase] : ''}</span>
          </dd>
        </div>
      </dl>
      <div className="dial">
        <input
          ref={input}
          type="range"
          min={0}
          max={23.75}
          step={0.25}
          value={value}
          aria-label={labels.dial}
          title={labels.dial}
          aria-valuetext={`${hourLabel(value)}, ${phase}`}
          onChange={(e) => sky.setHour(Number(e.currentTarget.value))}
          onPointerUp={() => track('sky_scrub', { hour: value })}
          style={{ ['--v' as string]: value / 23.75 }}
        />
        {/* The slot opens to the right of the slider, so the slider itself never moves under the pointer. */}
        <div className="dial-now-slot" data-on={sky.scrubbing || undefined}>
          <div>
            <button
              type="button"
              className="dial-now"
              aria-hidden={!sky.scrubbing}
              tabIndex={sky.scrubbing ? 0 : -1}
              onClick={() => {
                sky.reset();
                input.current?.focus();
              }}
            >
              {labels.now}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
