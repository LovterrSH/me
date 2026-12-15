import { useEffect, useState } from 'react';

interface BootPreloaderProps {
  onDone: () => void;
}

const BOOT_LINES = [
  '$ ssh guest@lovterrsh.dev',
  '[ ok ] Linux 7.3.8-arch1-1 x86_64 // tmux session 0',
  '[ ok ] mounting sectors: about projects ctf osu tools contact',
  '[ ok ] auth accepted — welcome to lovter@lovterrsh',
];

export function BootPreloader({ onDone }: BootPreloaderProps) {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(14);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timers: number[] = [];
    timers.push(window.setTimeout(() => { setStep(1); setProgress(44); }, 140));
    timers.push(window.setTimeout(() => { setStep(2); setProgress(78); }, 300));
    timers.push(window.setTimeout(() => { setStep(3); setProgress(100); }, 490));
    timers.push(window.setTimeout(() => setExiting(true), 720));
    timers.push(window.setTimeout(() => onDone(), 920));

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        onDone();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('keydown', handleKey);
    };
  }, [onDone]);

  return (
    <div
      onClick={onDone}
      role="status"
      aria-label="Initializing terminal portfolio"
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-200 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ backgroundColor: 'var(--paper)' }}
    >
      <div className="win hud-frame w-full max-w-lg">
        <div className="win-bar">
          <div className="flex items-center gap-2">
            <span className="seal-tag">TTY0</span>
            <span>lovter@lovterrsh — login</span>
          </div>
          <span className="text-[var(--accent-text)] font-bold">{progress}%</span>
        </div>
        <div className="p-5 font-mono-term text-xs sm:text-sm space-y-2">
          <div className="flex items-center gap-2 pb-2 border-b border-[var(--line-soft)]">
            <span className="text-[var(--accent-text)] font-bold text-lg">$</span>
            <span className="font-term-disp text-xl font-bold tracking-tight text-[var(--ink)]">
              LovterrSH
            </span>
            <span className="inline-block w-2.5 h-5 bg-[var(--accent)] cursor-blink" />
          </div>
          <div className="space-y-1.5 pt-1 min-h-[5.5rem]">
            {BOOT_LINES.slice(0, step + 1).map((line, i) => (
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
          <div className="pt-2">
            <div className="h-1.5 w-full bg-[var(--sunk)] border border-[var(--line)] overflow-hidden">
              <div
                className="h-full bg-[var(--accent)] transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between text-[11px] text-[var(--mist)]">
              <span>BOOTING SHELL // SECTOR 00-06</span>
              <span>click or press ESC to skip</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
