import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { ROUTES, type RouteId } from '../lib/router';
import { BGM_PLAYLIST, bgmEngine } from '../lib/audio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: RouteId) => void;
  theme: 'dark' | 'light';
  onSetTheme: (t: 'dark' | 'light') => void;
  onToggleBgm: () => void;
}

interface LogEntry {
  cmd?: string;
  lines: string[];
  tone?: 'normal' | 'ok' | 'err' | 'accent';
}

const HELP_LINES = [
  'Available commands:',
  '  ls                             list portfolio sectors',
  '  cd <sector>                    jump to home | about | projects | ctf | osu | tools | contact',
  '  whoami                         print operator identity',
  '  neofetch                       show system & stack summary',
  '  theme <dark|light>             switch terminal color scheme',
  '  bgm [next|prev|list]           control BGM playlist',
  '  open <github|osu|ctf|roblox>   open external profile in new tab',
  '  clear                          clear terminal buffer',
  '  exit                           close interactive shell',
];

export function CommandPalette({
  open,
  onClose,
  onNavigate,
  theme,
  onSetTheme,
  onToggleBgm,
}: CommandPaletteProps) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      lines: [
        'LovterrSH interactive shell (fish-compat) — type "help" for commands, Tab to autocomplete.',
      ],
      tone: 'ok',
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs, open]);

  if (!open) return null;

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistIdx(-1);

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = (parts[1] ?? '').toLowerCase();

    const append = (lines: string[], tone: LogEntry['tone'] = 'normal') => {
      setLogs((prev) => [...prev, { cmd: trimmed, lines, tone }]);
    };

    if (cmd === 'clear') {
      setLogs([]);
      return;
    }

    if (cmd === 'exit' || cmd === 'quit' || cmd === 'q') {
      onClose();
      return;
    }

    if (cmd === 'help' || cmd === '?') {
      append(HELP_LINES, 'normal');
      return;
    }

    if (cmd === 'ls') {
      append(
        ROUTES.map(
          (r) =>
            `drwxr-xr-x  ${r.sec}  ${r.id.padEnd(10)}  ${r.cmd.padEnd(14)}  # ${r.title}`,
        ),
        'normal',
      );
      return;
    }

    if (cmd === 'whoami') {
      append(
        [
          'LovterrSH (Rifqi Kamaluddin)',
          'work:     Currently Working — Backend Engineer',
          'role:     Backend Engineer (occasionally Full-Stack)',
          'ctf:      Lovter @ kumapens (#14 ID / #515 Global, 173.097 pts)',
          'osu!:     osu!mania 4K — #5,097 Global · #152 ID · 11,061 pp',
          'roblox:   Lovter (@bang_nicee) — ID #1991932798',
          'origin:   Indonesia // UTC+7',
        ],
        'ok',
      );
      return;
    }

    if (cmd === 'neofetch') {
      append(
        [
          'lovter@lovterrsh',
          '----------------',
          'OS:       Arch Linux x86_64 (Hyprland)',
          'Shell:    fish + JetBrains Mono',
          'Status:   Currently Working (Backend Engineer)',
          'Focus:    Go, TypeScript, Node.js, PHP/Laravel, Microservices & Docker',
          'Side:     Occasional Full-Stack (React/Next.js) · CTF · osu!mania 4K',
          'Theme:    ' + theme + ' (Arch Glacial Cyan)',
        ],
        'accent',
      );
      return;
    }

    if (cmd === 'bgm' || cmd === 'audio') {
      if (arg === 'next') {
        bgmEngine.nextTrack(true);
        append([`[ ok ] playing ${bgmEngine.trackTitle}`], 'ok');
      } else if (arg === 'prev') {
        bgmEngine.prevTrack(true);
        append([`[ ok ] playing ${bgmEngine.trackTitle}`], 'ok');
      } else if (arg === 'list' || arg === 'ls') {
        const cur = bgmEngine.getSnapshot().trackIndex;
        append(
          BGM_PLAYLIST.map((t, i) => `${i === cur ? '*' : ' '} [${i + 1}] ${t.title}`),
          'normal',
        );
      } else {
        onToggleBgm();
        append([`[ ok ] bgm toggled (${bgmEngine.trackTitle})`], 'ok');
      }
      return;
    }

    if (cmd === 'theme') {
      if (arg === 'dark' || arg === 'light') {
        onSetTheme(arg);
        append([`[ ok ] switched palette to ${arg} mode`], 'ok');
      } else {
        const next = theme === 'dark' ? 'light' : 'dark';
        onSetTheme(next);
        append([`[ ok ] toggled palette to ${next} mode`], 'ok');
      }
      return;
    }

    if (cmd === 'open') {
      const links: Record<string, string> = {
        github: 'https://github.com/LovterrSH',
        gh: 'https://github.com/LovterrSH',
        osu: 'https://osu.ppy.sh/users/26515778',
        ctf: 'https://ctftime.org/team/305909',
        ctftime: 'https://ctftime.org/team/305909',
        roblox: 'https://www.roblox.com/users/1991932798/profile',
        rbx: 'https://www.roblox.com/users/1991932798/profile',
      };
      if (links[arg]) {
        window.open(links[arg], '_blank', 'noopener,noreferrer');
        append([`[ ok ] opening ${links[arg]}`], 'ok');
      } else {
        append(['usage: open <github|osu|ctftime|roblox>'], 'err');
      }
      return;
    }

    const targetCandidate =
      cmd === 'cd' || cmd === 'cat' || cmd === 'man' || cmd === 'goto'
        ? arg.replace(/^[./~]+/, '').replace(/\/$/, '')
        : cmd.replace(/^[./~]+/, '').replace(/\/$/, '');

    const aliasMap: Record<string, RouteId> = {
      home: 'home',
      '~': 'home',
      about: 'about',
      info: 'about',
      projects: 'projects',
      proj: 'projects',
      ctf: 'ctf',
      ctftime: 'ctf',
      trials: 'ctf',
      osu: 'osu',
      'osu!': 'osu',
      tools: 'tools',
      tool: 'tools',
      contact: 'contact',
      mail: 'contact',
    };

    const dest = aliasMap[targetCandidate];
    if (dest) {
      onNavigate(dest);
      append([`[ ok ] cd /${dest}`], 'ok');
      window.setTimeout(() => onClose(), 180);
      return;
    }

    append([`sh: command not found: ${trimmed}`, 'Try "help" or "ls".'], 'err');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(input);
      setInput('');
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const next = Math.min(histIdx + 1, history.length - 1);
        setHistIdx(next);
        setInput(history[next]);
      }
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx <= 0) {
        setHistIdx(-1);
        setInput('');
      } else {
        const next = histIdx - 1;
        setHistIdx(next);
        setInput(history[next]);
      }
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const candidates = [
        'help',
        'ls',
        'whoami',
        'neofetch',
        'cd home',
        'cd about',
        'cd projects',
        'cd ctf',
        'cd osu',
        'cd tools',
        'cd contact',
        'theme dark',
        'theme light',
        'open github',
        'open osu',
        'open ctftime',
        'open roblox',
        'bgm',
        'clear',
      ];
      const match = candidates.find((c) => c.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-black/70 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="win hud-frame w-full max-w-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Interactive terminal shell"
      >
        <div className="win-bar">
          <div className="flex items-center gap-2">
            <span className="seal-tag">SHELL</span>
            <span>lovter@lovterrsh:~ — tty1</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="btn-term !p-1"
            aria-label="Close shell"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="px-3 py-2 border-b border-[var(--line-soft)] bg-[var(--raised)] flex flex-wrap gap-1.5">
          {['ls', 'whoami', 'neofetch', 'cd projects', 'cd ctf', 'cd osu', 'theme'].map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => runCommand(q)}
              className="flag-btn !py-0.5 !px-2 !text-[11px]"
            >
              $ {q}
            </button>
          ))}
        </div>

        <div
          ref={scrollRef}
          className="p-3.5 h-64 overflow-y-auto bg-[var(--sunk)] font-mono-term text-xs space-y-2.5"
        >
          {logs.map((entry, idx) => (
            <div key={idx} className="space-y-0.5">
              {entry.cmd ? (
                <div className="text-[var(--ink)]">
                  <span className="text-[var(--accent-text)] font-bold">$ </span>
                  {entry.cmd}
                </div>
              ) : null}
              {entry.lines.map((line, lIdx) => (
                <pre
                  key={lIdx}
                  className={`m-0 whitespace-pre-wrap font-mono-term leading-relaxed ${
                    entry.tone === 'ok'
                      ? 'text-[var(--jade)]'
                      : entry.tone === 'err'
                        ? 'text-[var(--gold)]'
                        : entry.tone === 'accent'
                          ? 'text-[var(--accent-text)]'
                          : 'text-[var(--ink-2)]'
                  }`}
                >
                  {line}
                </pre>
              ))}
            </div>
          ))}
        </div>

        <div className="px-3.5 py-2.5 border-t border-[var(--line)] bg-[var(--raised)] flex items-center gap-2 font-mono-term text-xs">
          <span className="text-[var(--jade)] font-bold shrink-0">lovter@lovterrsh:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type a command (help, ls, cd ctf, theme light)..."
            className="flex-1 bg-transparent border-0 outline-none text-[var(--ink)] placeholder:text-[var(--mist)] font-mono-term text-xs"
            autoComplete="off"
            spellCheck={false}
          />
          <span className="text-[10px] text-[var(--mist)] hidden sm:inline">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
