import { ROUTES, type RouteId } from '../lib/router';

interface SectorRadarProps {
  activeSector: RouteId;
  onSelectSector: (id: RouteId) => void;
  onOpenSector: (id: RouteId) => void;
}

const SECTORS = ROUTES.filter((r) => r.id !== 'home');

export function SectorRadar({
  activeSector,
  onSelectSector,
  onOpenSector,
}: SectorRadarProps) {
  const idx = Math.max(
    0,
    SECTORS.findIndex((s) => s.id === activeSector),
  );
  const current = SECTORS[idx] ?? SECTORS[0];
  const angleDeg = (idx / SECTORS.length) * 360 - 90;

  return (
    <div className="p-2 [@media(min-height:860px)]:px-2.5 [@media(min-height:860px)]:py-2 h-full flex flex-row [@media(min-height:860px)]:flex-col items-center [@media(min-height:860px)]:items-stretch justify-between gap-2 [@media(min-height:860px)]:gap-1.5 min-h-0">
      <div className="flex-1 [@media(min-height:860px)]:flex-none min-w-0 space-y-0 [@media(min-height:860px)]:space-y-[2px] font-mono-term text-[10px] [@media(min-height:860px)]:text-[11px] leading-tight">
        {SECTORS.map((sec) => {
          const isSel = sec.id === current.id;
          return (
            <button
              key={sec.id}
              type="button"
              onMouseEnter={() => onSelectSector(sec.id)}
              onClick={() => onOpenSector(sec.id)}
              className={`w-full flex items-center justify-between gap-1.5 px-1.5 [@media(min-height:860px)]:px-2 py-[2px] rounded-[2px] border cursor-pointer transition-colors ${
                isSel
                  ? 'bg-[var(--sunk)] border-[var(--line)] text-[var(--ink)]'
                  : 'bg-transparent border-transparent text-[var(--mist)] hover:text-[var(--ink-2)] hover:bg-[var(--sunk)]/50'
              }`}
            >
              <span className="flex items-center gap-1.5 min-w-0 truncate">
                <span
                  className="w-1.5 h-1.5 rounded-[1px] shrink-0"
                  style={{
                    backgroundColor: isSel ? 'var(--accent)' : 'var(--line-strong)',
                  }}
                />
                <span className="truncate">
                  {sec.sec}-{sec.label.slice(0, 4)}
                </span>
              </span>
              <span className={`shrink-0 hidden 2xl:inline [@media(min-height:860px)]:inline ${isSel ? 'text-[var(--accent-text)]' : 'opacity-60'}`}>
                {sec.cmd}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex [@media(min-height:860px)]:flex-1 min-h-0 items-center justify-center shrink-0">
        <button
          type="button"
          onClick={() => {
            const next = SECTORS[(idx + 1) % SECTORS.length];
            onSelectSector(next.id);
          }}
          title="Click dial to cycle sector"
          className="relative w-20 h-20 [@media(min-height:860px)]:w-[86px] [@media(min-height:860px)]:h-[86px] [@media(min-height:1020px)]:w-24 [@media(min-height:1020px)]:h-24 rounded-full border border-[var(--line)] bg-[var(--sunk)] flex items-center justify-center cursor-pointer group shrink-0"
        >
          <div className="absolute inset-2 [@media(min-height:1020px)]:inset-3 rounded-full border border-[var(--line-soft)]" />
          <div className="absolute inset-4 [@media(min-height:1020px)]:inset-6 rounded-full border border-[var(--line-soft)]" />
          <div className="absolute inset-x-0 top-1/2 h-px bg-[var(--line-soft)]" />
          <div className="absolute inset-y-0 left-1/2 w-px bg-[var(--line-soft)]" />
          <div
            className="absolute inset-1 rounded-full transition-transform duration-300"
            style={{
              transform: `rotate(${angleDeg}deg)`,
              background:
                'conic-gradient(from 0deg, var(--accent-tint) 0deg 60deg, transparent 60deg 360deg)',
            }}
          />
          <div
            className="absolute inset-0 transition-transform duration-300"
            style={{ transform: `rotate(${angleDeg + 90}deg)` }}
          >
            <span className="absolute top-1 [@media(min-height:1020px)]:top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
          </div>
          <div className="relative z-10 text-center font-mono-term leading-tight">
            <div className="text-[8px] tracking-widest text-[var(--mist)]">SEC</div>
            <div className="text-sm [@media(min-height:1020px)]:text-base font-bold text-[var(--ink)] group-hover:text-[var(--accent-text)] transition-colors">
              {current.sec}
            </div>
            <div className="text-[8.5px] [@media(min-height:1020px)]:text-[9.5px] text-[var(--ink-2)]">
              {idx + 1} / {SECTORS.length}
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
