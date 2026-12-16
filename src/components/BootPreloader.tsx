import { useEffect, useState } from 'react';

interface BootPreloaderProps {
  onDone: () => void;
}

const BOOT_LINES = [
  '$ ssh guest@lovterrsh.tech',
  '[ ok ] Linux 7.3.8-arch1-1 x86_64 // tmux session 0',
  '[ ok ] mounting sectors: about projects ctf osu tools contact',
  '[ ok ] auth accepted — welcome to lovter@lovterrsh',
];

const BOOT_DURATION_MS = 950;
const EXIT_HOLD_MS = 180;

export function BootPreloader({ onDone }: BootPreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prevCursor = document.documentElement.style.cursor;
    document.documentElement.style.cursor = 'wait';

    let raf = 0;
    let exitTimer = 0;
    let doneTimer = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / BOOT_DURATION_MS);
      // Smooth ease-out cubic progress ramp from 0 -> 100
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        raf = window.requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => {
          setExiting(true);
          document.documentElement.style.cursor = prevCursor;
          doneTimer = window.setTimeout(() => onDone(), 220);
        }, EXIT_HOLD_MS);
      }
    };

    raf = window.requestAnimationFrame(tick);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        document.documentElement.style.cursor = prevCursor;
        onDone();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', handleKey);
      document.documentElement.style.cursor = prevCursor;
    };
  }, [onDone]);

  const visibleLines =
    progress >= 88 ? 4 : progress >= 58 ? 3 : progress >= 28 ? 2 : 1;

  return (
    <div
      onClick={onDone}
      role="status"
      aria-label="Initializing terminal portfolio"
      className={`fixed inset-0 z-[10000] flex items-center justify-center p-4 cursor-wait transition-opacity duration-200 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ backgroundColor: 'var(--paper)' }}
    >
      {/* Subtle outer blueprint border frame */}
      <div className="pointer-events-none absolute inset-3 sm:inset-4 border border-[var(--line)]/70 rounded-[2px]" />

      <div className="win hud-frame w-full max-w-lg cursor-wait">
        <div className="win-bar">
          <div className="flex items-center gap-2">
            <span className="seal-tag">TTY0</span>
            <span>lovter@lovterrsh — login</span>
          </div>
          <span className="text-[var(--accent-text)] font-bold tabular-nums">
            {progress}%
          </span>
        </div>
        <div className="p-5 font-mono-term text-xs sm:text-sm space-y-2.5">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--line-soft)]">
            <div className="flex items-center gap-2">
              <span className="text-[var(--accent-text)] font-bold text-lg">$</span>
              <span className="font-term-disp text-xl font-bold tracking-tight text-[var(--ink)]">
                LovterrSH
              </span>
              <span className="inline-block w-2.5 h-5 bg-[var(--accent)] cursor-blink" />
            </div>
            <span className="text-[10px] tracking-[0.22em] uppercase text-[var(--mist)]">
              SYSTEM INIT
            </span>
          </div>

          <div className="space-y-1.5 pt-0.5 min-h-[5.5rem]">
            {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
              <div key={i} className="leading-snug">
                {line.startsWith('[ ok ]') ? (
                  <>
                    <span className="text-[var(--jade)]">[ ok ]</span>
                    <span className="text-[var(--ink-2)]">{line.slice(6)}</span>
                  </>
                ) : (
                  <span className="text-[var(--ink)]">{line}</span>
                )}
              </div>
            ))}
          </div>

          <div className="pt-1.5">
            <div className="h-[3px] w-full bg-[var(--sunk)] border border-[var(--line)] overflow-hidden">
              <div
                className="h-full bg-[var(--accent)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between text-[11px] text-[var(--mist)]">
              <span className="tracking-wider">
                CALIBRATING SHELL // {String(progress).padStart(3, '0')}%
              </span>
              <span>click or ESC to skip</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
