import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  FolderGit2,
  Home,
  Mail,
  Menu,
  Moon,
  Pause,
  Play,
  SkipForward,
  Sun,
  Terminal,
  User,
  Volume2,
  VolumeX,
  Wrench,
  X,
} from 'lucide-react';
import { CtfTimeIcon, OsuIcon } from './BrandIcons';
import { ROUTES, getRouteMeta, type RouteId } from '../lib/router';
import { bgmEngine, formatTime } from '../lib/audio';

interface TopBarProps {
  route: RouteId;
  onNavigate: (id: RouteId) => void;
  onHoverSector?: (id: RouteId) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenCommand: () => void;
  bgmPlaying: boolean;
  bgmMuted: boolean;
  bgmTitle: string;
  onToggleBgm: () => void;
  onNextBgm: () => void;
  onToggleMute: () => void;
}

function NavRouteIcon({ id }: { id: RouteId }) {
  const cls = 'w-3 h-3 shrink-0 opacity-85';
  switch (id) {
    case 'home':
      return <Home className={cls} />;
    case 'about':
      return <User className={cls} />;
    case 'projects':
      return <FolderGit2 className={cls} />;
    case 'ctf':
      return <CtfTimeIcon className={cls} />;
    case 'osu':
      return <OsuIcon className={cls} />;
    case 'tools':
      return <Wrench className={cls} />;
    case 'contact':
      return <Mail className={cls} />;
  }
}

export function TopBar({
  route,
  onNavigate,
  onHoverSector,
  theme,
  onToggleTheme,
  onOpenCommand,
  bgmPlaying,
  bgmMuted,
  bgmTitle,
  onToggleBgm,
  onNextBgm,
  onToggleMute,
}: TopBarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [elapsed, setElapsed] = useState(() => bgmEngine.getElapsed());
  const currentMeta = getRouteMeta(route);

  useEffect(() => {
    const id = window.setInterval(() => {
      setElapsed(bgmEngine.getElapsed());
    }, 300);
    return () => window.clearInterval(id);
  }, []);

  const handleNav = (id: RouteId) => {
    onNavigate(id);
    setDrawerOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--chrome)]/95 backdrop-blur-sm">
      <div className="w-full max-w-[1800px] mx-auto px-3 sm:px-4 min-h-[46px] flex items-center justify-between gap-2">
        {/* Left: Terminal host stamp + single-line command nav */}
        <div className="flex items-center gap-2 2xl:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-2 group cursor-pointer bg-transparent border-0 p-0 text-left shrink-0"
            title="Return to ./home"
          >
            <div className="w-7 h-7 rounded-[2px] border border-[var(--line)] bg-[var(--raised)] overflow-hidden shrink-0 flex items-center justify-center">
              <img
                src="/avatar.png?v=2"
                alt="LovterrSH"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center gap-1.5 font-mono-term text-xs sm:text-sm">
              {route !== 'home' ? (
                <ArrowLeft className="w-3.5 h-3.5 text-[var(--accent-text)] group-hover:-translate-x-0.5 transition-transform" />
              ) : null}
              <span className="font-bold tracking-tight text-[var(--ink)]">
                <span className="text-[var(--jade)]">lovter</span>
                <span className="text-[var(--mist)]">@</span>
                <span className="text-[var(--accent-text)]">lovterrsh</span>
              </span>
              <span className="hidden 2xl:inline text-[var(--mist)]">:~$</span>
            </div>
          </button>

          {route !== 'home' ? (
            <div className="hidden md:flex xl:hidden items-center gap-2 font-mono-term text-xs text-[var(--ink-2)] border-l border-[var(--line)] pl-3">
              <span className="text-[var(--accent-text)] font-semibold">{currentMeta.sec}</span>
              <span className="uppercase tracking-wider">{currentMeta.title}</span>
            </div>
          ) : null}

          {/* Desktop single-line command navigation */}
          <nav
            aria-label="Primary sections"
            className="hidden xl:flex items-center gap-0.5 2xl:gap-1 pl-2 2xl:pl-3 border-l border-[var(--line-soft)]"
          >
            {ROUTES.map((item) => {
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  onMouseEnter={() => onHoverSector?.(item.id)}
                  className={`flex items-center gap-1 2xl:gap-1.5 whitespace-nowrap shrink-0 px-1.5 2xl:px-2.5 py-1 rounded-[2px] font-mono-term text-[11px] 2xl:text-xs cursor-pointer transition-colors border ${
                    active
                      ? 'bg-[var(--accent)] text-[var(--on-accent)] border-[var(--accent)] font-bold'
                      : 'bg-transparent text-[var(--ink-2)] border-transparent hover:bg-[var(--raised)] hover:border-[var(--line)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span
                    className={`inline-flex items-center ${
                      active ? 'opacity-90' : 'text-[var(--accent-text)]'
                    }`}
                  >
                    <NavRouteIcon id={item.id} />
                  </span>
                  <span
                    className={`text-[9.5px] 2xl:text-[10px] tracking-wider ${
                      active ? 'opacity-90' : 'text-[var(--accent-text)]'
                    }`}
                  >
                    {item.sec}
                  </span>
                  <span>{item.cmd}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Shell trigger, BGM controls, Theme toggle, Mobile drawer */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCommand}
            className="btn-term !px-2 !py-1.5"
            title="Open terminal shell (press / or Ctrl+K)"
          >
            <Terminal className="w-3.5 h-3.5 text-[var(--accent-text)]" />
            <span className="hidden sm:inline text-xs">sh</span>
            <kbd className="hidden 2xl:inline text-[10px] px-1 py-0.5 rounded-[2px] border border-[var(--line)] text-[var(--mist)]">
              /
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleBgm}
            className={`btn-term !px-2 !py-1.5 ${
              bgmPlaying ? '!border-[var(--accent)] !text-[var(--accent-text)]' : ''
            }`}
            title={`${bgmPlaying ? 'Pause' : 'Play'} ${bgmTitle}`}
          >
            {bgmPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline text-xs">BGM</span>
          </button>

          <button
            type="button"
            onClick={onNextBgm}
            className="btn-term !p-1.5 hidden sm:inline-flex"
            title={`Next track (current: ${bgmTitle})`}
            aria-label="Next BGM track"
          >
            <SkipForward className="w-3.5 h-3.5 text-[var(--ink-2)]" />
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="btn-term !p-1.5 hidden sm:inline-flex"
            title={bgmMuted ? 'Unmute audio' : 'Mute audio'}
            aria-label={bgmMuted ? 'Unmute audio' : 'Mute audio'}
          >
            {bgmMuted ? (
              <VolumeX className="w-3.5 h-3.5 text-[var(--accent-text)]" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-[var(--ink-2)]" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="btn-term !px-2 !py-1.5"
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} terminal theme`}
          >
            {theme === 'dark' ? (
              <>
                <Moon className="w-3.5 h-3.5 text-[var(--accent-text)]" />
                <span className="hidden md:inline text-xs">Dark</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-[var(--accent-text)]" />
                <span className="hidden md:inline text-xs">Light</span>
              </>
            )}
          </button>

          <span className="hidden 2xl:inline font-mono-term text-[11px] text-[var(--mist)] px-1 tabular-nums">
            {formatTime(elapsed.current)}/{formatTime(elapsed.total)}
          </span>

          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            className="btn-term !p-1.5 xl:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={drawerOpen}
          >
            {drawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Collapsible Drawer for mobile/tablet */}
      {drawerOpen ? (
        <div className="xl:hidden border-t border-[var(--line)] bg-[var(--raised)] px-3 py-2.5">
          <div className="w-full max-w-[1800px] mx-auto flex flex-wrap gap-1.5">
            {ROUTES.map((item) => {
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-[2px] font-mono-term text-xs border cursor-pointer ${
                    active
                      ? 'bg-[var(--accent)] text-[var(--on-accent)] border-[var(--accent)] font-bold'
                      : 'bg-[var(--sunk)] text-[var(--ink-2)] border-[var(--line)] hover:text-[var(--ink)]'
                  }`}
                >
                  <NavRouteIcon id={item.id} />
                  <span className="opacity-80">{item.sec}</span>
                  <span>{item.cmd}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </header>
  );
}
