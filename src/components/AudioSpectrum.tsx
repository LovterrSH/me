import { useEffect, useState } from 'react';
import { SkipBack, SkipForward } from 'lucide-react';
import { bgmEngine } from '../lib/audio';

interface AudioSpectrumProps {
  playing: boolean;
  trackTitle: string;
  trackIndex: number;
  trackCount: number;
  onTogglePlay: () => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
}

const BAR_COUNT = 28;

export function AudioSpectrum({
  playing,
  trackTitle,
  trackIndex,
  trackCount,
  onTogglePlay,
  onPrevTrack,
  onNextTrack,
}: AudioSpectrumProps) {
  const [bins, setBins] = useState<number[]>(() => new Array(BAR_COUNT).fill(0.06));

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      if (playing) {
        const next = bgmEngine.getFrequencyBins(BAR_COUNT);
        setBins(next.map((v, i) => Math.max(0.07, v * (0.85 + 0.25 * Math.sin(i * 0.4)))));
      } else {
        setBins((prev) => prev.map((v) => Math.max(0.06, v * 0.86)));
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
          <span className="text-[10px] text-[var(--mist)] tabular-nums mr-0.5">
            [{trackIndex + 1}/{trackCount}]
          </span>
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
          const pct = Math.min(100, Math.max(8, Math.round(val * 100)));
          const isPeak = pct > 62;
          return (
            <div key={i} className="flex-1 h-full flex items-end">
              <div
                className="w-full rounded-t-[1px] transition-[height] duration-75"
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
