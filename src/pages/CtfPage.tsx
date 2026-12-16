import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  LayoutGrid,
  SplitSquareHorizontal,
  Trophy,
} from 'lucide-react';
import { WindowFrame } from '../components/WindowFrame';
import { CtfTimeIcon } from '../components/BrandIcons';
import { CTF_RECORDS, CTF_TEAM, type CtfRecord } from '../data/profile';
import type { RouteId } from '../lib/router';

interface CtfPageProps {
  onNavigate: (id: RouteId) => void;
}

type CtfFilter = 'all' | 'ctftime' | 'top50' | 'crypto' | 'web' | 'pwn' | 'rev' | 'local';
type ViewMode = 'split' | 'grid';

const FILTERS: { id: CtfFilter; flag: string; tag: string }[] = [
  { id: 'all', flag: '--all', tag: 'ALL' },
  { id: 'ctftime', flag: '--ctftime', tag: 'RANKED' },
  { id: 'top50', flag: '--top50', tag: 'TOP50' },
  { id: 'crypto', flag: '--crypto', tag: 'CRY' },
  { id: 'web', flag: '--web', tag: 'WEB' },
  { id: 'pwn', flag: '--pwn', tag: 'PWN' },
  { id: 'rev', flag: '--rev', tag: 'REV' },
  { id: 'local', flag: '--other', tag: 'OTHER' },
];

function matchesFilter(rec: CtfRecord, filter: CtfFilter): boolean {
  switch (filter) {
    case 'all':
      return true;
    case 'ctftime':
      return rec.kind === 'ctftime';
    case 'top50':
      return rec.placeNum !== undefined && rec.placeNum <= 50;
    case 'crypto':
      return rec.categories.includes('CRYPTO');
    case 'web':
      return rec.categories.includes('WEB') || rec.categories.includes('WEB3');
    case 'pwn':
      return rec.categories.includes('PWN') || rec.categories.includes('KOTH');
    case 'rev':
      return rec.categories.includes('REV');
    case 'local':
      return rec.kind === 'local';
  }
}

export function CtfPage({ onNavigate }: CtfPageProps) {
  const [filter, setFilter] = useState<CtfFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('split');
  const [selectedId, setSelectedId] = useState<string>(CTF_RECORDS[0].id);

  const visible = useMemo(
    () => CTF_RECORDS.filter((r) => matchesFilter(r, filter)),
    [filter],
  );

  const selected = useMemo(
    () => visible.find((r) => r.id === selectedId) ?? visible[0] ?? CTF_RECORDS[0],
    [visible, selectedId],
  );

  return (
    <div className="space-y-4">
      <div className="border border-[var(--line)] rounded-[2px] bg-[var(--raised)] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 font-mono-term text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[var(--jade)] font-bold">[ ok ]</span>
          <span className="text-[var(--ink)]">
            team <strong className="text-[var(--accent-text)]">{CTF_TEAM.name}</strong>
          </span>
          <span className="text-[var(--mist)]">·</span>
          <span className="text-[var(--ink-2)]">
            handle <span className="text-[var(--ink)]">{CTF_TEAM.playerHandle}</span>
          </span>
          <span className="text-[var(--mist)]">·</span>
          <span className="text-[var(--gold)] font-semibold">
            {CTF_TEAM.countryRank2026} Indonesia ({CTF_TEAM.globalRank2026} Global)
          </span>
          <span className="text-[var(--mist)]">·</span>
          <span className="text-[var(--ink-2)]">
            {CTF_TEAM.ratingPoints2026} rating pts (2026)
          </span>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={CTF_TEAM.teamUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[var(--accent-text)] hover:underline inline-flex items-center gap-1.5"
          >
            <CtfTimeIcon className="w-3.5 h-3.5" />
            <span>ctftime.org/team/305909</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {viewMode === 'split' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <WindowFrame
            tag="CTF"
            command="ls -la ctf/competitions/"
            hud
            className="lg:col-span-7"
            rightSlot={
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setViewMode('split')}
                  className="btn-accent !py-0.5 !px-2 !text-[10px]"
                  title="Terminal split view"
                >
                  <SplitSquareHorizontal className="w-3 h-3" />
                  <span>SPLIT</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className="btn-term !py-0.5 !px-2 !text-[10px]"
                  title="Card grid view"
                >
                  <LayoutGrid className="w-3 h-3" />
                  <span>GRID</span>
                </button>
              </div>
            }
          >
            <div className="p-3.5 border-b border-[var(--line-soft)] flex flex-wrap gap-1.5">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`flag-btn ${filter === f.id ? 'is-active' : ''}`}
                >
                  <span className="text-[10px] text-[var(--accent-text)] font-bold">{f.tag}</span>
                  <span>{f.flag}</span>
                </button>
              ))}
            </div>

            <div className="overflow-x-auto max-h-[540px] overflow-y-auto">
              <table className="w-full border-collapse font-mono-term text-xs">
                <thead className="sticky top-0 bg-[var(--raised)] z-10">
                  <tr className="border-b border-[var(--line)] text-[10px] tracking-widest uppercase text-[var(--mist)] text-left">
                    <th className="py-2.5 pl-4 pr-2 font-medium">IDX</th>
                    <th className="py-2.5 px-2 font-medium">DATE</th>
                    <th className="py-2.5 px-2 font-medium">EVENT</th>
                    <th className="py-2.5 px-2 font-medium text-right">PLACE</th>
                    <th className="py-2.5 pl-2 pr-4 font-medium text-right">RATING</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((rec, i) => {
                    const active = selected?.id === rec.id;
                    return (
                      <tr
                        key={rec.id}
                        onClick={() => setSelectedId(rec.id)}
                        className={`ls-row ${active ? 'is-active' : ''}`}
                      >
                        <td className="py-2.5 pl-4 pr-2 text-[var(--mist)] tabular-nums">
                          [{String(i + 1).padStart(2, '0')}]
                        </td>
                        <td className="py-2.5 px-2 text-[var(--ink-2)] tabular-nums whitespace-nowrap">
                          {rec.dateTag}
                        </td>
                        <td className="py-2.5 px-2">
                          <span className="text-[var(--ink)] font-medium">{rec.event}</span>
                        </td>
                        <td className="py-2.5 px-2 text-right font-semibold text-[var(--gold)] tabular-nums">
                          {rec.place}
                        </td>
                        <td className="py-2.5 pl-2 pr-4 text-right font-semibold text-[var(--accent-text)] tabular-nums">
                          {rec.ratingPoints ?? rec.kind.toUpperCase()}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="px-4 py-2.5 border-t border-[var(--line)] bg-[var(--sunk)] flex items-center justify-between font-mono-term text-[11px] text-[var(--mist)]">
              <span>
                SHOWING {visible.length} OF {CTF_RECORDS.length} RECORDS · {CTF_TEAM.ratingPoints2026} PTS (2026)
              </span>
              <span className="hidden sm:inline">CLICK ROW TO INSPECT</span>
            </div>
          </WindowFrame>

          {selected ? (
            <WindowFrame
              tag="REPORT"
              command={`cat ctf/${selected.year}/${selected.slug}/REPORT.md`}
              className="lg:col-span-5"
            >
              <div className="p-4 sm:p-5 space-y-4">
                <div>
                  <div className="font-mono-term text-xs text-[var(--mist)] mb-1">
                    {selected.team} · {selected.dateTag} {selected.year} · {selected.kind.toUpperCase()}
                  </div>
                  <h2 className="font-term-disp text-xl sm:text-2xl font-bold text-[var(--ink)] leading-tight">
                    {selected.event}
                  </h2>
                </div>

                <div className="grid grid-cols-[110px_1fr] gap-y-1.5 font-mono-term text-xs border-y border-[var(--line-soft)] py-3">
                  <span className="text-[var(--mist)]">placement</span>
                  <span className="text-[var(--gold)] font-bold">{selected.place}</span>
                  <span className="text-[var(--mist)]">ctf points</span>
                  <span className="text-[var(--ink)]">{selected.ctfPoints ?? 'N/A (non-CTFtime)'}</span>
                  <span className="text-[var(--mist)]">rating pts</span>
                  <span className="text-[var(--accent-text)] font-bold">
                    {selected.ratingPoints ?? '—'}
                  </span>
                  <span className="text-[var(--mist)]">team</span>
                  <span className="text-[var(--jade)]">● {selected.team}</span>
                </div>

                <p className="font-prose text-[14.5px] text-[var(--ink)] leading-relaxed m-0">
                  {selected.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {selected.categories.map((cat) => (
                    <span
                      key={cat}
                      className="px-2 py-0.5 rounded-[2px] border border-[var(--line)] bg-[var(--sunk)] font-mono-term text-[10px] tracking-wider text-[var(--ink-2)]"
                    >
                      {cat}
                    </span>
                  ))}
                </div>

                <div className="space-y-1.5">
                  {selected.notes.map((n, i) => (
                    <div key={i} className="flex items-start gap-2 font-prose text-xs text-[var(--ink-2)]">
                      <span className="font-mono-term text-[var(--accent-text)]">&gt;</span>
                      <span>{n}</span>
                    </div>
                  ))}
                </div>

                <div className="term-box space-y-1.5 text-xs">
                  {selected.url ? (
                    <div className="flex items-center gap-1.5 overflow-x-auto">
                      <span className="text-[var(--mist)] select-none">$ open</span>
                      <a
                        href={selected.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[var(--accent-text)] underline underline-offset-2 hover:text-[var(--ink)] inline-flex items-center gap-1"
                      >
                        <span>{selected.url.replace(/^https?:\/\//, '')}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    </div>
                  ) : null}
                  <div className="flex items-center gap-1.5 overflow-x-auto">
                    <span className="text-[var(--mist)] select-none">$ open</span>
                    <a
                      href={CTF_TEAM.playerUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[var(--accent-text)] underline underline-offset-2 hover:text-[var(--ink)] inline-flex items-center gap-1"
                    >
                      <span>ctftime.org/user/210031 (Lovter)</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="px-4 py-2.5 border-t border-[var(--line)] bg-[var(--sunk)] flex items-center justify-between font-mono-term text-xs text-[var(--mist)]">
                <span>SECTOR 03 // CTF ARCHIVE</span>
                <button
                  type="button"
                  onClick={() => onNavigate('osu')}
                  className="flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--accent-text)] cursor-pointer bg-transparent border-0 font-mono-term text-xs font-semibold"
                >
                  <span>OSU! 4K</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </WindowFrame>
          ) : null}
        </div>
      ) : (
        <WindowFrame
          tag="SEC 03"
          command="ls -la ctf/ --format=cards"
          hud
          rightSlot={
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setViewMode('split')}
                className="btn-term !py-0.5 !px-2 !text-[10px]"
              >
                <SplitSquareHorizontal className="w-3 h-3" />
                <span>SPLIT</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className="btn-accent !py-0.5 !px-2 !text-[10px]"
              >
                <LayoutGrid className="w-3 h-3" />
                <span>GRID</span>
              </button>
            </div>
          }
        >
          <div className="p-3.5 border-b border-[var(--line-soft)] flex flex-wrap gap-1.5">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`flag-btn ${filter === f.id ? 'is-active' : ''}`}
              >
                <span className="text-[10px] text-[var(--accent-text)] font-bold">{f.tag}</span>
                <span>{f.flag}</span>
              </button>
            ))}
          </div>

          <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3.5 max-h-[560px] overflow-y-auto content-start">
            {visible.map((rec, i) => (
              <article
                key={rec.id}
                className="border border-[var(--line)] rounded-[2px] bg-[var(--sunk)] p-4 flex flex-col justify-between gap-3 hover:border-[var(--accent)] transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2 font-mono-term text-xs">
                    <Trophy className="w-3.5 h-3.5 text-[var(--gold)] shrink-0" />
                    <span className="text-[var(--accent-text)] font-semibold">{rec.dateTag}</span>
                    <span className="text-[var(--mist)]">/</span>
                    <span className="text-[var(--mist)] tabular-nums">
                      #{String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="px-1.5 py-0.5 rounded-[2px] bg-[var(--gold-tint)] text-[var(--gold)] font-bold text-[10px]">
                      {rec.place}
                    </span>
                  </div>
                  {rec.url ? (
                    <a
                      href={rec.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-term !py-1 !px-2 !text-[10px] no-underline shrink-0"
                    >
                      <span>INFO</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="font-mono-term text-[10px] text-[var(--mist)] px-2 py-1 border border-[var(--line-soft)] rounded-[2px]">
                      {rec.kind.toUpperCase()}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-term-disp text-base font-bold text-[var(--ink)] tracking-tight uppercase">
                    {rec.event}
                  </h3>
                  <p className="font-prose text-xs text-[var(--ink-2)] mt-1 leading-relaxed m-0">
                    {rec.summary}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-[var(--line-soft)] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {rec.categories.map((cat) => (
                      <span
                        key={cat}
                        className="px-2 py-0.5 rounded-[2px] border border-[var(--line)] bg-[var(--raised)] font-mono-term text-[10px] tracking-wider text-[var(--ink-2)]"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                  {rec.ratingPoints ? (
                    <span className="font-mono-term text-[11px] text-[var(--accent-text)] font-semibold">
                      +{rec.ratingPoints} pts
                    </span>
                  ) : null}
                </div>
              </article>
            ))}
          </div>

          <div className="px-4 py-2.5 border-t border-[var(--line)] bg-[var(--sunk)] flex items-center justify-between font-mono-term text-xs text-[var(--mist)]">
            <span>
              SHOWING {visible.length} OF {CTF_RECORDS.length} COMPETITION RECORDS
            </span>
            <button
              type="button"
              onClick={() => onNavigate('osu')}
              className="flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--accent-text)] cursor-pointer bg-transparent border-0 font-mono-term text-xs font-semibold"
            >
              <span>OSU! 4K</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </WindowFrame>
      )}
    </div>
  );
}
