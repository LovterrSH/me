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
import { SocialBrandIcon } from '../components/BrandIcons';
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
const TIMELINE_LANES = [0, 1, 2, 3, 4, 5] as const;

interface SectorVisualMeta {
  title: string;
  sub: string;
  bgImage: string;
  bgPosition: string;
  creditName: string;
  creditUrl: string;
}

const SECTOR_VISUALS: Record<RouteId, SectorVisualMeta> = {
  home: {
    title: 'Backend Engineer',
    sub: 'Go · TypeScript · PHP · occasional full-stack',
    bgImage: '/backgrounds/home.jpg',
    bgPosition: '62% 28%',
    creditName: 'ashima',
    creditUrl: 'https://www.pixiv.net/en/artworks/133535742',
  },
  about: {
    title: 'About Me',
    sub: 'Backend Engineer · CTF · osu!mania 4K',
    bgImage: '/backgrounds/about.jpg',
    bgPosition: '70% 30%',
    creditName: 'Pilot Webber',
    creditUrl: 'https://www.pixiv.net/en/users/24211736',
  },
  projects: {
    title: 'Projects',
    sub: `${PROJECTS.length} archived builds & open-source repos`,
    bgImage: '/backgrounds/projects.jpg',
    bgPosition: '42% 38%',
    creditName: '@Kokoya_art',
    creditUrl: 'https://x.com/Kokoya_art/status/2116075615304798407',
  },
  ctf: {
    title: 'CTF Log',
    sub: `kumapens · ${CTF_TEAM.countryRank2026} ID · ${CTF_RECORDS.length} events`,
    bgImage: '/backgrounds/ctf.jpg',
    bgPosition: '72% 58%',
    creditName: 'Pilot Webber',
    creditUrl: 'https://www.pixiv.net/en/users/24211736',
  },
  osu: {
    title: 'osu!mania 4K',
    sub: `${OSU_PROFILE.countryRank} ID · ${OSU_PROFILE.pp} pp · Roblox`,
    bgImage: '/backgrounds/osu.jpg',
    bgPosition: '50% 35%',
    creditName: 'rebecca',
    creditUrl: 'https://www.pixiv.net/en/artworks/109922665',
  },
  tools: {
    title: 'Tools',
    sub: 'CTF codec, osu! calc & CLI ref',
    bgImage: '/backgrounds/tools.jpg',
    bgPosition: '66% 32%',
    creditName: 'Pilot Webber',
    creditUrl: 'https://www.pixiv.net/en/users/24211736',
  },
  contact: {
    title: 'Contact',
    sub: 'Web projects, APIs & full-stack inquiries',
    bgImage: '/backgrounds/contact.jpg',
    bgPosition: '50% 38%',
    creditName: 'mzhu',
    creditUrl: 'https://x.com/mzhu112646',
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

          {/* Top HUD coordinates + compact header badge + top-right artist credit pill */}
          <div className="relative z-10 px-3 pt-2.5 space-y-2">
            <div className="flex items-center justify-between gap-2 font-mono-term text-[10px] tracking-wider text-[#b7cae3]">
              <span>LOVTERRSH // ID-{currentSector.sec}</span>
              <span>{PROFILE.coordinates}</span>
            </div>

            <div className="flex items-start justify-between gap-2">
              <div className="inline-flex items-center gap-2.5 px-2.5 py-1.5 rounded-[2px] border border-[#2d3b52]/85 bg-[#0a0f18]/75 backdrop-blur-[3px] min-w-0">
                <div className="w-9 h-9 xl:w-10 xl:h-10 rounded-[2px] border border-[#38bdf8]/75 bg-[#10151f] overflow-hidden shrink-0">
                  <img
                    src={PROFILE.avatar}
                    alt={PROFILE.handle}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-mono-term text-[9px] text-[#34d399]">
                    $ whoami
                  </div>
                  <h1 className="font-term-disp text-lg xl:text-xl font-extrabold tracking-tight text-[#e4eef9] leading-none flex items-center gap-1 mt-0.5">
                    <span className="text-[#5cd0ff]">&gt;</span>
                    <span>{PROFILE.handle}</span>
                    <span className="inline-block w-2 h-3.5 xl:h-4 bg-[#38bdf8] cursor-blink ml-0.5" />
                  </h1>
                  <div className="font-mono-term text-[10px] text-[#9eb4d1] mt-0.5 truncate">
                    {currentSector.cmd}
                  </div>
                </div>
              </div>

              {/* Artist credit positioned top-right (distinct from bottom-footer credit placement) */}
              <a
                href={currentVisual.creditUrl}
                target="_blank"
                rel="noreferrer"
                title={`Artwork by ${currentVisual.creditName}`}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-[2px] border border-[#2d3b52]/80 bg-[#0a0f18]/75 hover:border-[#38bdf8] backdrop-blur-[3px] font-mono-term text-[9.5px] text-[#b7cae3] hover:text-[#5cd0ff] transition-colors no-underline shrink-0"
              >
                <span className="text-[#7b92b2]">art:</span>
                <span className="font-semibold">{currentVisual.creditName}</span>
                <ExternalLink className="w-2.5 h-2.5 opacity-80" />
              </a>
            </div>
          </div>

          {/* Concise bottom card — minimal & unobstructed */}
          <div className="relative z-10 px-3 pb-2.5 pt-2 bg-[#070a0f]/82 backdrop-blur-[4px] border-t border-[#222c3e]/90 space-y-2">
            <div className="flex items-end justify-between gap-2">
              <div className="min-w-0">
                <div className="font-mono-term text-[9.5px] tracking-wider uppercase text-[#5cd0ff] font-bold">
                  $ {currentSector.cmd}
                </div>
                <div className="font-term-disp text-sm xl:text-base font-bold text-[#e4eef9] leading-tight truncate mt-0.5">
                  {currentVisual.title}
                </div>
                <div className="font-mono-term text-[10.5px] text-[#9eb4d1] truncate mt-0.5">
                  {currentVisual.sub}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(activeSector === 'home' ? 'about' : activeSector)}
                className="btn-accent shrink-0 !py-1.5 !px-2.5 !text-[11px]"
              >
                <span>{activeSector === 'home' ? 'ABOUT' : 'OPEN'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="pt-1.5 border-t border-[#222c3e]/80 flex items-center justify-between font-mono-term text-[10.5px] text-[#7b92b2]">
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
                className="btn-term !px-2 !py-0.5 !text-[10px] font-bold no-underline !gap-1"
              >
                <SocialBrandIcon id={s.id} className="w-3 h-3 text-[var(--accent-text)] shrink-0" />
                <span>{s.short}</span>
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
          <div className="min-w-[600px] flex-1 flex flex-col min-h-0">
            {/* Full 12-Month 2026 Calendar Header (JAN..DEC, clickable ruler to scrub BGM playhead) */}
            <div
              onClick={handleTimelineScrub}
              title="Click timeline ruler to seek BGM"
              className="grid grid-cols-12 border-b border-[var(--line)] font-mono-term text-[9.5px] xl:text-[10px] text-[var(--mist)] shrink-0 cursor-pointer select-none hover:bg-[var(--raised)]/40 transition-colors"
            >
              {TIMELINE_COLUMNS.map((col) => (
                <div
                  key={col.key}
                  className="px-1.5 py-1 border-r last:border-r-0 border-[var(--line-soft)] flex items-center justify-between"
                >
                  <span className="text-[var(--ink-2)] font-semibold">{col.label}</span>
                  {col.key === 'dec' ? (
                    <span className="hidden xl:inline text-[8.5px] text-[var(--accent-text)]">
                      NOW
                    </span>
                  ) : null}
                </div>
              ))}
            </div>

            {/* 6 Staggered Calendar Lanes — exact proportional day widths + non-overlapping labels + live BGM playhead */}
            <div className="relative flex-1 py-0.5 grid grid-rows-6 min-h-0">
              <div className="pointer-events-none absolute inset-0 grid grid-cols-12">
                {TIMELINE_COLUMNS.map((col) => (
                  <div
                    key={col.key}
                    className="border-r last:border-r-0 border-[var(--line-soft)]/55"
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
                    className="relative border-b last:border-b-0 border-[var(--line-soft)]/40 min-h-[18px]"
                  >
                    {laneBars.map((bar) => {
                      const leftPct = (bar.startCol / totalCols) * 100;
                      const widthPct = ((bar.endCol - bar.startCol) / totalCols) * 100;
                      const isSel = bar.id === selectedBar.id;
                      const minBarPx = bar.days >= 10 ? 0 : bar.days >= 3 ? 11 : bar.days === 2 ? 8 : 6;
                      const barBg =
                        bar.tone === 'accent'
                          ? 'bg-[var(--accent-tint)] border-[var(--accent)]'
                          : bar.tone === 'gold'
                            ? 'bg-[var(--gold-tint)] border-[var(--gold)]'
                            : bar.tone === 'jade'
                              ? 'bg-[var(--jade-tint)] border-[var(--jade)]'
                              : 'bg-[var(--azure-tint)] border-[var(--azure)]';
                      const solidFill =
                        bar.tone === 'accent'
                          ? 'bg-[var(--accent)]/45 border-[var(--accent)]'
                          : bar.tone === 'gold'
                            ? 'bg-[var(--gold)]/45 border-[var(--gold)]'
                            : bar.tone === 'jade'
                              ? 'bg-[var(--jade)]/45 border-[var(--jade)]'
                              : 'bg-[var(--azure)]/45 border-[var(--azure)]';

                      return (
                        <button
                          key={bar.id}
                          type="button"
                          onMouseEnter={() => {
                            setSelectedTimelineId(bar.id);
                            onSelectSector('ctf');
                          }}
                          onClick={() => onNavigate('ctf')}
                          title={`${bar.label} · ${bar.period} (${bar.days}d)`}
                          style={{
                            left: `${leftPct}%`,
                            width: `${widthPct}%`,
                            minWidth: minBarPx ? `${minBarPx}px` : undefined,
                          }}
                          className={`group absolute top-1/2 -translate-y-1/2 h-[15px] [@media(min-height:860px)]:h-[18px] rounded-[2px] border cursor-pointer transition-all overflow-visible p-0 ${
                            bar.days >= 10 ? barBg : solidFill
                          } ${isSel ? 'ring-1 ring-[var(--ink)] z-10 opacity-100' : 'opacity-90 hover:opacity-100'}`}
                        >
                          <span
                            className={`absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-mono-term text-[9.5px] [@media(min-height:860px)]:text-[10.5px] leading-none transition-colors ${
                              bar.labelSide === 'left' ? 'right-full pr-1.5 text-right' : 'left-full pl-1.5 text-left'
                            } ${
                              isSel
                                ? 'text-[var(--ink)] font-bold'
                                : 'text-[var(--ink-2)] group-hover:text-[var(--ink)]'
                            }`}
                          >
                            {bar.label}
                          </span>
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
