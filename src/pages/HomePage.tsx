import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Terminal,
} from 'lucide-react';
import { WindowFrame } from '../components/WindowFrame';
import { AudioSpectrum } from '../components/AudioSpectrum';
import { SectorRadar } from '../components/SectorRadar';
import { bgmEngine } from '../lib/audio';
import {
  CTF_RECORDS,
  CTF_TEAM,
  OSU_PROFILE,
  PROFILE,
  PROJECTS,
  SKILL_BARS,
  SOCIALS,
  TIMELINE_BARS,
  TIMELINE_COLUMNS,
} from '../data/profile';
import { ROUTES, type RouteId } from '../lib/router';

interface HomePageProps {
  activeSector: RouteId;
  onSelectSector: (id: RouteId) => void;
  onNavigate: (id: RouteId) => void;
  onOpenCommand: () => void;
  bgmPlaying: boolean;
  bgmTitle: string;
  bgmIndex: number;
  onToggleBgm: () => void;
  onPrevBgm: () => void;
  onNextBgm: () => void;
}

const SECTORS = ROUTES.filter((r) => r.id !== 'home');
const TIMELINE_LANES = [0, 1, 2, 3] as const;

interface SectorVisualMeta {
  headline: string;
  sub: string;
  metric: string;
  bgImage: string;
  bgPosition: string;
}

const SECTOR_VISUALS: Record<RouteId, SectorVisualMeta> = {
  home: {
    headline: 'LovterrSH // Terminal Workspace',
    sub: 'Hover any sector menu to preview modules, or click through to explore projects, CTF logs, osu!mania 4K, and tools.',
    metric: '7 SECTORS // LIVE SHELL',
    bgImage: '/backgrounds/home.jpg',
    bgPosition: '62% 28%',
  },
  about: {
    headline: 'Operator Dossier & Stack Matrix',
    sub: 'Backend engineer (currently working) — Go, TypeScript, PHP, and occasional full-stack web builds.',
    metric: '4 DOMAINS // ARCH + HYPR',
    bgImage: '/backgrounds/about.jpg',
    bgPosition: '70% 30%',
  },
  projects: {
    headline: 'Production Systems & Open-Source Repos',
    sub: 'Production microservices, JagaWarga (IOFest), LSP SMKN 24 Portal, Trava (Go/Flutter), StockGo.',
    metric: `${PROJECTS.length} ARCHIVED ENTRIES`,
    bgImage: '/backgrounds/projects.jpg',
    bgPosition: '42% 38%',
  },
  ctf: {
    headline: 'kumapens CTFtime Campaign & Competitions',
    sub: `Ranked ${CTF_TEAM.countryRank2026} Indonesia / ${CTF_TEAM.globalRank2026} Global in 2026 (${CTF_TEAM.ratingPoints2026} pts) plus ARA 7.0 Finalist.`,
    metric: `${CTF_RECORDS.length} COMPETITION RECORDS`,
    bgImage: '/backgrounds/ctf.jpg',
    bgPosition: '72% 58%',
  },
  osu: {
    headline: 'osu!mania 4K & Roblox Telemetry',
    sub: `${OSU_PROFILE.globalRank} Global (${OSU_PROFILE.countryRank} ID) · ${OSU_PROFILE.pp} pp · ${OSU_PROFILE.accuracy} acc · 626pp top play.`,
    metric: `${OSU_PROFILE.playCount} PLAYS // ROBLOX`,
    bgImage: '/backgrounds/osu.jpg',
    bgPosition: '50% 35%',
  },
  tools: {
    headline: 'Browser Terminal Utilities & Calculators',
    sub: 'Offline CTF codec (Base64/Hex/XOR/SHA-256), osu!mania 4K accuracy & snap-to-BPM calc, CLI cheatsheet.',
    metric: '4 WORKBENCHES',
    bgImage: '/backgrounds/tools.jpg',
    bgPosition: '66% 32%',
  },
  contact: {
    headline: 'Direct Inquiry & Social Channels',
    sub: 'Available for web projects, backend APIs, or full-stack collaborations. Linked to GitHub, CTFtime, osu!, and Roblox.',
    metric: 'INDONESIA // UTC+7',
    bgImage: '/backgrounds/contact.jpg',
    bgPosition: '50% 38%',
  },
};

export function HomePage({
  activeSector,
  onSelectSector,
  onNavigate,
  onOpenCommand,
  bgmPlaying,
  bgmTitle,
  bgmIndex,
  onToggleBgm,
  onPrevBgm,
  onNextBgm,
}: HomePageProps) {
  const [selectedTimelineId, setSelectedTimelineId] = useState<string>(
    TIMELINE_BARS[TIMELINE_BARS.length - 1].id,
  );
  const [visualHover, setVisualHover] = useState(false);
  const [visualPan, setVisualPan] = useState({ x: 0, y: 0 });
  const [bgmProgress, setBgmProgress] = useState(() => bgmEngine.getProgress());

  useEffect(() => {
    let raf = 0;
    const syncProgress = () => {
      setBgmProgress(bgmEngine.getProgress());
      if (bgmPlaying) {
        raf = window.requestAnimationFrame(syncProgress);
      }
    };
    syncProgress();
    return () => window.cancelAnimationFrame(raf);
  }, [bgmPlaying, bgmIndex]);

  const handleTimelineScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = (e.clientX - rect.left) / rect.width;
    bgmEngine.seekToRatio(ratio);
    setBgmProgress(Math.min(1, Math.max(0, ratio)));
  };

  const handleVisualMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setVisualPan({
      x: Number((-nx * 14).toFixed(2)),
      y: Number((-ny * 14).toFixed(2)),
    });
  };

  const sectorIdx = Math.max(
    0,
    ROUTES.findIndex((s) => s.id === activeSector),
  );
  const currentSector = ROUTES[sectorIdx] ?? ROUTES[0];
  const currentVisual = SECTOR_VISUALS[activeSector];
  const selectedBar =
    TIMELINE_BARS.find((b) => b.id === selectedTimelineId) ?? TIMELINE_BARS[0];

  const cycleSector = (delta: number) => {
    const next = ROUTES[(sectorIdx + delta + ROUTES.length) % ROUTES.length];
    onSelectSector(next.id);
  };

  const totalCols = TIMELINE_COLUMNS.length;

  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[minmax(0,0.85fr)_minmax(0,1.25fr)_minmax(0,1.2fr)] gap-2.5 xl:gap-3 items-stretch min-h-0">
      {/* MODULE 01: Tall Left Visual Terminal Card */}
      <WindowFrame
        tag="01"
        command={`cat ./sector_${currentSector.sec}_${currentSector.id}.md`}
        hud
        className="lg:col-span-4 lg:row-span-3 h-full min-h-0"
        rightSlot={
          <span className="font-mono-term text-[10px] text-[var(--mist)] flex items-center gap-1.5">
            <span>TTY-{currentSector.sec}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
          </span>
        }
        bodyClassName="p-2.5 xl:p-3 flex flex-col justify-between h-full min-h-0"
      >
        <div
          onMouseEnter={() => setVisualHover(true)}
          onMouseMove={handleVisualMove}
          onMouseLeave={() => {
            setVisualHover(false);
            setVisualPan({ x: 0, y: 0 });
          }}
          className="hud-frame relative flex-1 min-h-[420px] lg:min-h-0 rounded-[2px] border border-[var(--line)] bg-[#070a0f] flex flex-col justify-between overflow-hidden"
        >
          {/* GPU-accelerated hover zoom + cursor parallax wrapper */}
          <div
            className="pointer-events-none absolute inset-0 will-change-transform"
            style={{
              transform: visualHover
                ? `translate3d(${visualPan.x}px, ${visualPan.y}px, 0) scale(1.08)`
                : 'translate3d(0px, 0px, 0) scale(1)',
              transition: 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {ROUTES.map((sec) => {
              const vis = SECTOR_VISUALS[sec.id];
              const isCurrent = sec.id === activeSector;
              return (
                <img
                  key={sec.id}
                  src={vis.bgImage}
                  alt={`${sec.label} sector artwork`}
                  style={{ objectPosition: vis.bgPosition }}
                  className={`pointer-events-none absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ease-out ${
                    isCurrent ? 'opacity-92' : 'opacity-0'
                  }`}
                />
              );
            })}
          </div>

          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(7,10,15,0.82) 0%, rgba(7,10,15,0.22) 34%, rgba(7,10,15,0.34) 56%, rgba(7,10,15,0.94) 84%, rgba(7,10,15,0.98) 100%)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(rgba(56,189,248,0.65) 0.75px, transparent 0.75px)',
              backgroundSize: '20px 20px',
            }}
          />

          {/* Top HUD coordinates + compact header badge */}
          <div className="relative z-10 px-3 pt-2.5 space-y-2">
            <div className="flex items-center justify-between font-mono-term text-[10px] tracking-wider text-[#b7cae3]">
              <span>LOVTERRSH // ID-{currentSector.sec}</span>
              <span>{PROFILE.coordinates}</span>
            </div>

            <div className="inline-flex items-center gap-2.5 px-2.5 py-1.5 rounded-[2px] border border-[#2d3b52]/85 bg-[#0a0f18]/75 backdrop-blur-[3px]">
              <div className="w-9 h-9 xl:w-10 xl:h-10 rounded-[2px] border border-[#38bdf8]/75 bg-[#10151f] overflow-hidden shrink-0">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.handle}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="font-mono-term text-[9px] text-[#34d399]">
                  $ whoami --sector={currentSector.id}
                </div>
                <h1 className="font-term-disp text-lg xl:text-xl font-extrabold tracking-tight text-[#e4eef9] leading-none flex items-center gap-1 mt-0.5">
                  <span className="text-[#5cd0ff]">&gt;</span>
                  <span>{PROFILE.handle}</span>
                  <span className="inline-block w-2 h-3.5 xl:h-4 bg-[#38bdf8] cursor-blink ml-0.5" />
                </h1>
                <div className="font-mono-term text-[10px] text-[#9eb4d1] mt-0.5">
                  [{currentSector.sec}] {currentSector.cmd}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom anchored terminal sector readout + role + controls */}
          <div className="relative z-10 px-3 pb-2.5 pt-2 bg-[#070a0f]/84 backdrop-blur-[4px] border-t border-[#222c3e]/90 space-y-2">
            <div className="space-y-0.5">
              <div className="flex items-center justify-between gap-2 font-mono-term text-[10px]">
                <span className="text-[#5cd0ff] font-bold uppercase tracking-wider whitespace-nowrap">
                  $ {currentSector.cmd}
                </span>
                <span className="text-[#34d399] truncate">{currentVisual.metric}</span>
              </div>
              <div className="font-term-disp text-xs font-bold text-[#e4eef9] leading-snug truncate">
                {currentVisual.headline}
              </div>
              <p className="font-prose text-[11px] text-[#a5b9d4] leading-snug m-0 line-clamp-2">
                {currentVisual.sub}
              </p>
            </div>

            <div className="border-t border-[#222c3e] pt-1.5 flex items-end justify-between gap-2">
              <div className="min-w-0">
                <div className="font-mono-term text-[9px] tracking-widest uppercase text-[#7b92b2]">
                  ROLE // CURRENTLY WORKING
                </div>
                <div className="font-mono-term text-[11px] xl:text-xs font-semibold text-[#e4eef9] leading-snug truncate">
                  Backend Engineer (Currently Working)
                </div>
                <div className="font-mono-term text-[9.5px] text-[#9eb4d1] truncate">
                  Microservices &amp; APIs · occasional full-stack
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(activeSector === 'home' ? 'about' : activeSector)}
                className="btn-accent shrink-0 !py-1 !px-2.5 !text-[11px]"
              >
                <span>{activeSector === 'home' ? 'ABOUT' : 'OPEN'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-between font-mono-term text-[10.5px] text-[#7b92b2]">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => cycleSector(-1)}
                  className="inline-flex items-center justify-center p-1 rounded-[2px] border border-[#2b3950] bg-[#10151f] text-[#e4eef9] hover:border-[#38bdf8] cursor-pointer"
                  aria-label="Previous sector"
                >
                  <ChevronLeft className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => cycleSector(1)}
                  className="inline-flex items-center justify-center p-1 rounded-[2px] border border-[#2b3950] bg-[#10151f] text-[#e4eef9] hover:border-[#38bdf8] cursor-pointer"
                  aria-label="Next sector"
                >
                  <ChevronRight className="w-3 h-3" />
                </button>
                <span className="ml-0.5 tabular-nums text-[#b7cae3]">
                  {String(sectorIdx + 1).padStart(2, '0')} /{' '}
                  {String(ROUTES.length).padStart(2, '0')}
                </span>
              </div>
              <button
                type="button"
                onClick={onOpenCommand}
                className="inline-flex items-center gap-1 text-[#5cd0ff] hover:underline bg-transparent border-0 cursor-pointer font-mono-term text-[10.5px]"
              >
                <Terminal className="w-3 h-3" />
                <span>OPEN SHELL</span>
              </button>
            </div>
          </div>
        </div>
      </WindowFrame>

      {/* Right Top: 02 AUDIO + 03 STATUS TELEMETRY */}
      <WindowFrame
        tag="02"
        command="bgm --spectrum --shuffle"
        className="lg:col-span-4 h-full min-h-0"
        rightSlot={
          <span className="font-mono-term text-[10px] text-[var(--mist)]">
            {bgmPlaying ? 'LIVE' : 'IDLE'}
          </span>
        }
        bodyClassName="h-full min-h-0"
      >
        <AudioSpectrum
          playing={bgmPlaying}
          trackTitle={bgmTitle}
          onTogglePlay={onToggleBgm}
          onPrevTrack={onPrevBgm}
          onNextTrack={onNextBgm}
        />
      </WindowFrame>

      <WindowFrame
        tag="03"
        command="systemctl status lovterrsh"
        className="lg:col-span-4 h-full min-h-0"
        rightSlot={
          <span className="font-mono-term text-[10px] text-[var(--jade)] flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--jade)] pulse-dot" />
            ACTIVE
          </span>
        }
        bodyClassName="p-2.5 [@media(min-height:860px)]:p-3.5 flex flex-col justify-between gap-1.5 h-full min-h-0"
      >
        <div className="space-y-1 font-mono-term min-h-0">
          <div className="text-[11px] [@media(min-height:860px)]:text-xs font-bold text-[var(--ink)] truncate">
            {PROFILE.headline}
          </div>
          <div className="text-[10px] [@media(min-height:860px)]:text-[11px] text-[var(--ink-2)] leading-snug">
            <span className="text-[var(--jade)]">[work]</span> Currently working — Backend Engineer
            <br />
            <span className="text-[var(--accent-text)]">[role]</span> Backend APIs &amp; microservices (occasional full-stack)
            <br />
            <span className="text-[var(--gold)]">[ctf]</span> kumapens {CTF_TEAM.countryRank2026} ID ·{' '}
            <span className="text-[var(--azure)]">[osu!]</span> {OSU_PROFILE.countryRank} ID ({OSU_PROFILE.pp}pp)
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-1.5 pt-1.5 border-t border-[var(--line-soft)] shrink-0">
          <div className="flex items-center gap-1.5">
            {SOCIALS.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                title={`${s.label}: ${s.handle}`}
                className="btn-term !px-2 !py-0.5 !text-[10px] font-bold no-underline"
              >
                {s.short}
              </a>
            ))}
          </div>
          <span className="font-mono-term text-[10px] text-[var(--mist)]">
            {PROFILE.timezone}
          </span>
        </div>
      </WindowFrame>

      {/* Right Middle: 04 SPLIT 2026 KUMAPENS CTF TIMELINE (9 INDIVIDUAL EVENTS) */}
      <WindowFrame
        tag="04"
        command="git log --ctf kumapens --year=2026"
        className="lg:col-span-8 h-full min-h-0"
        rightSlot={
          <div className="flex items-center gap-1.5 font-mono-term text-[10px]">
            <span className="hidden sm:inline text-[var(--ink)] truncate max-w-[180px]">
              {selectedBar.label}
            </span>
            <span className="px-1.5 py-0.5 rounded-[2px] border border-[var(--line)] bg-[var(--raised)] text-[var(--gold)] font-bold">
              {selectedBar.role}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('ctf')}
              className="btn-accent !py-0.5 !px-2 !text-[10px]"
            >
              <span>ALL</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        }
        bodyClassName="p-2.5 xl:p-3 flex flex-col justify-between gap-2 h-full min-h-0"
      >
        <div className="flex-1 min-h-0 flex flex-col border border-[var(--line)] rounded-[2px] bg-[var(--sunk)] overflow-x-auto">
          <div className="min-w-[500px] flex-1 flex flex-col min-h-0">
            {/* 5-Column 2026 Campaign Header (clickable ruler to scrub BGM playhead) */}
            <div
              onClick={handleTimelineScrub}
              title="Click timeline ruler to seek BGM"
              className="grid grid-cols-5 border-b border-[var(--line)] font-mono-term text-[10px] text-[var(--mist)] shrink-0 cursor-pointer select-none hover:bg-[var(--raised)]/40 transition-colors"
            >
              {TIMELINE_COLUMNS.map((col) => (
                <div
                  key={col.key}
                  className="px-2 py-1 border-r last:border-r-0 border-[var(--line-soft)] flex justify-between"
                >
                  <span className="text-[var(--ink-2)] font-semibold">{col.label}</span>
                  <span>{col.sub}</span>
                </div>
              ))}
            </div>

            {/* 4 Staggered Gantt Event Lanes — slim centered timeline bars + live BGM playhead */}
            <div className="relative flex-1 py-0.5 grid grid-rows-4 min-h-0">
              <div className="pointer-events-none absolute inset-0 grid grid-cols-5">
                {TIMELINE_COLUMNS.map((col) => (
                  <div
                    key={col.key}
                    className="border-r last:border-r-0 border-[var(--line-soft)]/70"
                  />
                ))}
              </div>

              {/* DAW-style vertical BGM progress playhead (visible while playing or scrubbed) */}
              {bgmPlaying || bgmProgress > 0.001 ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 z-20 -translate-x-1/2 flex flex-col items-center"
                  style={{ left: `${(bgmProgress * 100).toFixed(3)}%` }}
                >
                  <span
                    className="block w-2.5 h-[7px] bg-[var(--accent)] shrink-0"
                    style={{ clipPath: 'polygon(12% 0%, 88% 0%, 100% 35%, 50% 100%, 0% 35%)' }}
                  />
                  <span className="block w-[1.5px] flex-1 bg-[var(--ink)]/90 shadow-[0_0_8px_var(--accent)]" />
                </div>
              ) : null}

              {TIMELINE_LANES.map((lane) => {
                const laneBars = TIMELINE_BARS.filter((b) => b.lane === lane);
                return (
                  <div
                    key={lane}
                    className="relative border-b last:border-b-0 border-[var(--line-soft)]/45 min-h-[24px]"
                  >
                    {laneBars.map((bar) => {
                      const leftPct = (bar.startCol / totalCols) * 100;
                      const widthPct = ((bar.endCol - bar.startCol) / totalCols) * 100;
                      const isSel = bar.id === selectedBar.id;
                      const barBg =
                        bar.tone === 'accent'
                          ? 'bg-[var(--accent-tint)] border-[var(--accent)] text-[var(--ink)]'
                          : bar.tone === 'gold'
                            ? 'bg-[var(--gold-tint)] border-[var(--gold)] text-[var(--ink)]'
                            : bar.tone === 'jade'
                              ? 'bg-[var(--jade-tint)] border-[var(--jade)] text-[var(--ink)]'
                              : 'bg-[var(--azure-tint)] border-[var(--azure)] text-[var(--ink)]';

                      return (
                        <button
                          key={bar.id}
                          type="button"
                          onMouseEnter={() => {
                            setSelectedTimelineId(bar.id);
                            onSelectSector('ctf');
                          }}
                          onClick={() => onNavigate('ctf')}
                          style={{
                            left: `${leftPct}%`,
                            width: `${widthPct}%`,
                          }}
                          className={`absolute top-1/2 -translate-y-1/2 h-[21px] [@media(min-height:860px)]:h-[24px] px-2 rounded-[2px] border font-mono-term text-[10px] [@media(min-height:860px)]:text-[11px] flex items-center text-left cursor-pointer transition-all overflow-hidden ${barBg} ${
                            isSel
                              ? 'ring-1 ring-[var(--ink)] font-bold z-10'
                              : 'opacity-85 hover:opacity-100'
                          }`}
                        >
                          <span className="truncate">{bar.label}</span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 font-mono-term text-[10.5px] xl:text-[11px] text-[var(--ink-2)] shrink-0">
          <div className="min-w-0 truncate">
            <span className="text-[var(--accent-text)] font-bold">[{selectedBar.period}] </span>
            <span>{selectedBar.detail}</span>
          </div>
          {selectedBar.url ? (
            <a
              href={selectedBar.url}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--accent-text)] hover:underline inline-flex items-center gap-1 shrink-0"
            >
              <span>CTFTIME</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          ) : null}
        </div>
      </WindowFrame>

      {/* Right Bottom: 05 SKILLS & SECTORS + 06 RADAR */}
      <WindowFrame
        tag="05"
        command="ls -la ./skills ./sectors"
        className="lg:col-span-5 h-full min-h-0"
        rightSlot={
          <span className="font-mono-term text-[10px] text-[var(--mist)]">
            {PROJECTS.length} PROJECTS
          </span>
        }
        bodyClassName="p-2.5 [@media(min-height:860px)]:p-3.5 flex flex-col justify-between gap-1.5 [@media(min-height:860px)]:gap-2 h-full min-h-0"
      >
        <div className="flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-12 gap-2.5 [@media(min-height:860px)]:gap-4 items-center">
          <div className="sm:col-span-7 space-y-1 [@media(min-height:860px)]:space-y-1.5">
            <div className="font-mono-term text-[9.5px] [@media(min-height:860px)]:text-[10px] tracking-widest uppercase text-[var(--mist)]">
              STACK UTILIZATION
            </div>
            <div className="space-y-0.5 [@media(min-height:860px)]:space-y-1.5">
              {SKILL_BARS.map((sk) => {
                const filled = Math.round((sk.pct / 100) * 10);
                const fillColor =
                  sk.tone === 'accent'
                    ? 'var(--accent)'
                    : sk.tone === 'gold'
                      ? 'var(--gold)'
                      : sk.tone === 'jade'
                        ? 'var(--jade)'
                        : 'var(--azure)';
                return (
                  <div
                    key={sk.name}
                    className="grid grid-cols-[1fr_auto_28px] items-center gap-1.5 font-mono-term text-[9.5px] [@media(min-height:860px)]:text-[10px]"
                  >
                    <span className="text-[var(--ink-2)] truncate">{sk.name}</span>
                    <div className="flex gap-[2px]">
                      {Array.from({ length: 10 }).map((_, idx) => (
                        <span
                          key={idx}
                          className="w-1.5 xl:w-2 h-2 [@media(min-height:860px)]:h-2.5 rounded-[1px]"
                          style={{
                            backgroundColor:
                              idx < filled ? fillColor : 'var(--line-soft)',
                          }}
                        />
                      ))}
                    </div>
                    <span className="text-right text-[var(--mist)] tabular-nums">
                      {sk.pct}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="sm:col-span-5 space-y-1 [@media(min-height:860px)]:space-y-1.5">
            <div className="font-mono-term text-[9.5px] [@media(min-height:860px)]:text-[10px] tracking-widest uppercase text-[var(--mist)]">
              SECTORS (HOVER)
            </div>
            <div className="grid grid-cols-3 gap-1 [@media(min-height:860px)]:gap-1.5">
              {SECTORS.map((sec) => {
                const isSel = sec.id === activeSector;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => onNavigate(sec.id)}
                    onMouseEnter={() => onSelectSector(sec.id)}
                    className={`py-1.5 [@media(min-height:860px)]:py-2 px-1 rounded-[2px] border font-mono-term text-[10.5px] [@media(min-height:860px)]:text-[11px] font-bold tracking-wider cursor-pointer transition-colors ${
                      isSel
                        ? 'bg-[var(--accent)] text-[var(--on-accent)] border-[var(--accent)]'
                        : 'bg-[var(--sunk)] text-[var(--ink-2)] border-[var(--line)] hover:border-[var(--accent)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {sec.short}
                  </button>
                );
              })}
              {SECTORS.map((sec) => {
                const isSel = sec.id === activeSector;
                return (
                  <button
                    key={`s-${sec.id}`}
                    type="button"
                    onMouseEnter={() => onSelectSector(sec.id)}
                    onClick={() => onNavigate(sec.id)}
                    className={`py-1 [@media(min-height:860px)]:py-1.5 px-1 rounded-[2px] border font-mono-term text-[9.5px] [@media(min-height:860px)]:text-[10px] cursor-pointer transition-colors ${
                      isSel
                        ? 'bg-[var(--raised)] text-[var(--accent-text)] border-[var(--accent)] font-bold'
                        : 'bg-[var(--sunk)]/60 text-[var(--mist)] border-[var(--line-soft)] hover:text-[var(--ink)]'
                    }`}
                  >
                    S{sec.sec}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-1.5 border-t border-[var(--line-soft)] flex items-center justify-between font-mono-term text-[10px] text-[var(--mist)] shrink-0">
          <span>
            SECTOR {currentSector.sec} · {currentSector.label}
          </span>
          <span className="text-[var(--accent-text)]">LOVTERRSH // ARCH</span>
        </div>
      </WindowFrame>

      <WindowFrame tag="06" command="./radar --sectors" className="lg:col-span-3 h-full min-h-0" bodyClassName="h-full min-h-0">
        <SectorRadar
          activeSector={activeSector === 'home' ? 'about' : activeSector}
          onSelectSector={(id) => onSelectSector(id)}
          onOpenSector={onNavigate}
        />
      </WindowFrame>
    </div>
  );
}
