import { useEffect, useRef, useState } from 'react';
import { SkipBack, SkipForward } from 'lucide-react';
import { bgmEngine } from '../lib/audio';

interface AudioSpectrumProps {
  playing: boolean;
  trackTitle: string;
  onTogglePlay: () => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
}

const BAR_COUNT = 28;

export function AudioSpectrum({
  playing,
  trackTitle,
  onTogglePlay,
  onPrevTrack,
  onNextTrack,
}: AudioSpectrumProps) {
  const [bins, setBins] = useState<number[]>(() => new Array(BAR_COUNT).fill(0.06));
  const smoothRef = useRef<Float32Array>(new Float32Array(BAR_COUNT).fill(0.06));

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      const curr = smoothRef.current;
      if (playing) {
        const raw = bgmEngine.getFrequencyBins(BAR_COUNT);
        const next = new Array<number>(BAR_COUNT);
        for (let i = 0; i < BAR_COUNT; i++) {
          const target = Math.max(0.06, raw[i] ?? 0.06);
          const rate = target > curr[i] ? 0.22 : 0.1;
          curr[i] += (target - curr[i]) * rate;
          next[i] = curr[i];
        }
        setBins(next);
      } else {
        const next = new Array<number>(BAR_COUNT);
        for (let i = 0; i < BAR_COUNT; i++) {
          curr[i] = Math.max(0.06, curr[i] * 0.88);
          next[i] = curr[i];
        }
        setBins(next);
      }
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(raf);
  }, [playing]);

  return (
    <div className="h-full w-full p-2.5 xl:p-3 flex flex-col justify-between gap-2 min-h-0">
      <div className="flex items-center justify-between gap-2 font-mono-term text-[11px] text-[var(--mist)]">
        <button
          type="button"
          onClick={onTogglePlay}
          className="flex items-center gap-1.5 min-w-0 bg-transparent border-0 p-0 cursor-pointer text-left group"
          title={playing ? 'Click to pause' : 'Click to play'}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
              playing ? 'bg-[var(--jade)] pulse-dot' : 'bg-[var(--line-strong)]'
            }`}
          />
          <span className="truncate text-[var(--ink-2)] group-hover:text-[var(--accent-text)] transition-colors">
            {trackTitle}
          </span>
        </button>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onPrevTrack}
            className="btn-term !p-1"
            title="Previous track"
            aria-label="Previous track"
          >
            <SkipBack className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={onNextTrack}
            className="btn-term !p-1"
            title="Next track"
            aria-label="Next track"
          >
            <SkipForward className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div
        onClick={onTogglePlay}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onTogglePlay();
          }
        }}
        title={playing ? 'Click to pause audio' : 'Click to start audio'}
        className="flex-1 min-h-[34px] flex items-end gap-[3px] px-1.5 pt-1.5 pb-1 bg-[var(--sunk)] border border-[var(--line-soft)] hover:border-[var(--accent)]/60 rounded-[2px] cursor-pointer transition-colors"
      >
        {bins.map((val, i) => {
          const pct = Math.min(100, Math.max(7, Math.round(val * 100)));
          const isPeak = playing && pct > 66;
          return (
            <div key={i} className="flex-1 h-full flex items-end">
              <div
                className="w-full rounded-t-[1px] transition-[height] duration-100"
                style={{
                  height: `${pct}%`,
                  backgroundColor: isPeak
                    ? 'var(--jade)'
                    : playing
                      ? 'var(--accent)'
                      : 'var(--line-strong)',
                  opacity: playing ? 0.92 : 0.45,
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
