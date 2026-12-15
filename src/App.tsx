import { useCallback, useEffect, useState } from 'react';
import { BootPreloader } from './components/BootPreloader';
import { CommandPalette } from './components/CommandPalette';
import { TopBar } from './components/TopBar';
import { bgmEngine } from './lib/audio';
import { ROUTES, getRouteMeta, pathToRoute, type RouteId } from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CtfPage } from './pages/CtfPage';
import { HomePage } from './pages/HomePage';
import { OsuPage } from './pages/OsuPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ToolsPage } from './pages/ToolsPage';

function getInitialTheme(): 'dark' | 'light' {
  try {
    const saved = window.localStorage.getItem('lovterrsh-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

export function App() {
  const [route, setRoute] = useState<RouteId>(() => pathToRoute(window.location.pathname));
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [booted, setBooted] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem('lovterrsh-booted') === '1';
    } catch {
      return false;
    }
  });
  const [commandOpen, setCommandOpen] = useState(false);
  const [bgmState, setBgmState] = useState(() => bgmEngine.getSnapshot());
  const [previewSector, setPreviewSector] = useState<RouteId>('home');
  const [quickCmd, setQuickCmd] = useState('');
  const [quickFeedback, setQuickFeedback] = useState<string | null>(null);

  useEffect(() => bgmEngine.subscribe(setBgmState), []);

  const navigate = useCallback((id: RouteId) => {
    const meta = getRouteMeta(id);
    setRoute(id);
    if (window.location.pathname !== meta.path) {
      window.history.pushState({ route: id }, '', meta.path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPop = () => setRoute(pathToRoute(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('lovterrsh-theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    const meta = getRouteMeta(route);
    document.title =
      route === 'home'
        ? 'LovterrSH // Terminal Portfolio'
        : `LovterrSH // ${meta.sec} ${meta.label}`;
  }, [route]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inField =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((v) => !v);
        return;
      }

      if (!inField && e.key === '/' && !commandOpen) {
        e.preventDefault();
        setCommandOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commandOpen]);

  const handleBootDone = useCallback(() => {
    setBooted(true);
    try {
      window.sessionStorage.setItem('lovterrsh-booted', '1');
    } catch {
      // ignore
    }
  }, []);

  const toggleBgm = useCallback(() => {
    bgmEngine.togglePlay();
  }, []);

  const nextBgm = useCallback(() => {
    bgmEngine.nextTrack(true);
  }, []);

  const prevBgm = useCallback(() => {
    bgmEngine.prevTrack(true);
  }, []);

  const toggleMute = useCallback(() => {
    bgmEngine.toggleMute();
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = quickCmd.trim();
    if (!raw) return;
    const parts = raw.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = (parts[1] ?? '').toLowerCase().replace(/^[./~]+/, '').replace(/\/$/, '');

    const aliasMap: Record<string, RouteId> = {
      home: 'home',
      '~': 'home',
      about: 'about',
      projects: 'projects',
      proj: 'projects',
      ctf: 'ctf',
      osu: 'osu',
      tools: 'tools',
      contact: 'contact',
    };

    const flash = (msg: string) => {
      setQuickFeedback(msg);
      window.setTimeout(() => setQuickFeedback(null), 2400);
    };

    if (cmd === 'theme') {
      const next = arg === 'light' || arg === 'dark' ? arg : theme === 'dark' ? 'light' : 'dark';
      setTheme(next);
      flash(`theme -> ${next}`);
    } else if (cmd === 'bgm') {
      if (arg === 'next') {
        nextBgm();
        flash(`track -> ${bgmEngine.trackTitle}`);
      } else if (arg === 'prev') {
        prevBgm();
        flash(`track -> ${bgmEngine.trackTitle}`);
      } else {
        toggleBgm();
        flash('bgm toggled');
      }
    } else if (cmd === 'help' || cmd === 'whoami' || cmd === 'neofetch' || cmd === 'ls') {
      setCommandOpen(true);
    } else if (cmd === 'cd' || cmd === 'goto' || aliasMap[cmd.replace(/^[./]+/, '')]) {
      const dest = aliasMap[cmd === 'cd' || cmd === 'goto' ? arg : cmd.replace(/^[./]+/, '')];
      if (dest) {
        navigate(dest);
        flash(`cd /${dest}`);
      } else {
        flash(`unknown target: ${raw}`);
      }
    } else {
      flash(`unknown cmd: ${raw} (press / for shell)`);
    }
    setQuickCmd('');
  };

  const isFullViewportRoute = route === 'home' || route === 'about';

  return (
    <div
      className={
        isFullViewportRoute
          ? 'min-h-dvh lg:h-dvh lg:overflow-hidden flex flex-col'
          : 'min-h-dvh flex flex-col'
      }
    >
      {!booted ? <BootPreloader onDone={handleBootDone} /> : null}

      <TopBar
        route={route}
        onNavigate={navigate}
        onHoverSector={setPreviewSector}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommand={() => setCommandOpen(true)}
        bgmPlaying={bgmState.playing}
        bgmMuted={bgmState.muted}
        bgmTitle={bgmState.track.title}
        onToggleBgm={toggleBgm}
        onNextBgm={nextBgm}
        onToggleMute={toggleMute}
      />

      <main
        className={
          isFullViewportRoute
            ? 'flex-1 flex flex-col w-full max-w-[1800px] mx-auto px-3 sm:px-4 py-2 lg:overflow-hidden min-h-0'
            : 'flex-1 w-full max-w-[1400px] mx-auto px-3 sm:px-5 py-4'
        }
      >
        {route === 'home' ? (
          <HomePage
            activeSector={previewSector}
            onSelectSector={setPreviewSector}
            onNavigate={navigate}
            onOpenCommand={() => setCommandOpen(true)}
            bgmPlaying={bgmState.playing}
            bgmTitle={bgmState.track.title}
            bgmIndex={bgmState.trackIndex}
            bgmCount={bgmState.trackCount}
            onToggleBgm={toggleBgm}
            onPrevBgm={prevBgm}
            onNextBgm={nextBgm}
          />
        ) : null}
        {route === 'about' ? <AboutPage onNavigate={navigate} /> : null}
        {route === 'projects' ? <ProjectsPage onNavigate={navigate} /> : null}
        {route === 'ctf' ? <CtfPage onNavigate={navigate} /> : null}
        {route === 'osu' ? <OsuPage onNavigate={navigate} /> : null}
        {route === 'tools' ? <ToolsPage onNavigate={navigate} /> : null}
        {route === 'contact' ? <ContactPage onNavigate={navigate} /> : null}
      </main>

      {/* Authentic tmux-style bottom status bar + live inline command prompt */}
      <footer className="sticky bottom-0 z-30 border-t border-[var(--line)] bg-[var(--chrome)]/95 backdrop-blur-sm px-3 sm:px-4 py-1 shrink-0">
        <div className="w-full max-w-[1800px] mx-auto flex flex-wrap items-center justify-between gap-2 font-mono-term text-[11px]">
          {/* Left: tmux session tag + clickable window indices */}
          <div className="flex items-center gap-1.5 overflow-x-auto">
            <span className="seal-tag !py-0.5 !px-1.5 !text-[10px]">[0:lovterrsh]</span>
            <div className="hidden md:flex items-center gap-1">
              {ROUTES.map((r, i) => {
                const active = r.id === route;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => navigate(r.id)}
                    onMouseEnter={() => setPreviewSector(r.id)}
                    className={`px-1.5 py-0.5 rounded-[2px] border-0 cursor-pointer font-mono-term text-[11px] transition-colors ${
                      active
                        ? 'bg-[var(--accent-tint)] text-[var(--accent-text)] font-bold'
                        : 'bg-transparent text-[var(--mist)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {i}:{r.id}
                    {active ? '*' : ''}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center: live inline command bar */}
          <form
            onSubmit={handleQuickSubmit}
            className="flex-1 min-w-[180px] max-w-xs flex items-center gap-1.5 bg-[var(--sunk)] border border-[var(--line-soft)] rounded-[2px] px-2 py-0.5 focus-within:border-[var(--accent)]"
          >
            <span className="text-[var(--jade)] font-bold select-none">$</span>
            <input
              type="text"
              value={quickCmd}
              onChange={(e) => setQuickCmd(e.target.value)}
              placeholder="cd ctf | theme light | /"
              aria-label="Quick terminal command"
              className="w-full bg-transparent border-0 outline-none text-[var(--ink)] placeholder:text-[var(--mist)] font-mono-term text-[11px]"
              spellCheck={false}
              autoComplete="off"
            />
          </form>

          {/* Right: system status */}
          <div className="hidden sm:flex items-center gap-2.5 text-[var(--mist)] shrink-0">
            {quickFeedback ? (
              <span className="text-[var(--jade)]">[{quickFeedback}]</span>
            ) : (
              <span>[arch-7.3.8]</span>
            )}
            <span className="text-[var(--accent-text)]">[{theme}]</span>
            <span>UTC+7</span>
          </div>
        </div>
      </footer>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onNavigate={navigate}
        theme={theme}
        onSetTheme={setTheme}
        onToggleBgm={toggleBgm}
      />
    </div>
  );
}

export default App;
