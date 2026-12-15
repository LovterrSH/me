import type { ReactNode } from 'react';

interface WindowFrameProps {
  tag: string;
  command: string;
  rightSlot?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  hud?: boolean;
}

export function WindowFrame({
  tag,
  command,
  rightSlot,
  children,
  className = '',
  bodyClassName = '',
  hud = false,
}: WindowFrameProps) {
  return (
    <section className={`win min-h-0 ${hud ? 'hud-frame' : ''} ${className}`}>
      <div className="win-bar">
        <div className="flex items-center gap-2 min-w-0">
          <span className="seal-tag">{tag}</span>
          <span className="text-[var(--accent-text)] font-bold shrink-0">$</span>
          <span className="truncate tracking-tight text-[var(--ink-2)]">{command}</span>
        </div>
        {rightSlot ? <div className="flex items-center gap-2 shrink-0">{rightSlot}</div> : null}
      </div>
      <div className={`flex-1 min-h-0 ${bodyClassName}`}>{children}</div>
    </section>
  );
}
