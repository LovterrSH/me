import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Check,
  Copy,
  ExternalLink,
  FolderGit2,
} from 'lucide-react';
import { WindowFrame } from '../components/WindowFrame';
import { GitHubIcon } from '../components/BrandIcons';
import { PROJECTS, type ProjectItem } from '../data/profile';
import type { RouteId } from '../lib/router';

interface ProjectsPageProps {
  onNavigate: (id: RouteId) => void;
}

type CategoryFilter = 'all' | ProjectItem['category'];

const FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: '--all' },
  { id: 'work', label: '--working' },
  { id: 'backend', label: '--backend' },
  { id: 'fullstack', label: '--web' },
  { id: 'mobile', label: '--mobile' },
];

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);
  const [copied, setCopied] = useState(false);

  const visible = useMemo(
    () => (filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter],
  );

  const currentIdx = Math.max(
    0,
    visible.findIndex((p) => p.id === selectedId),
  );
  const current = visible[currentIdx] ?? visible[0];

  const stepProject = (delta: number) => {
    if (visible.length === 0) return;
    const next = visible[(currentIdx + delta + visible.length) % visible.length];
    setSelectedId(next.id);
  };

  const handleCopyClone = (cmd: string) => {
    void navigator.clipboard?.writeText(cmd);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <WindowFrame
          tag="PROJ"
          command="ls -la projects/"
          hud
          className="lg:col-span-6"
          rightSlot={
            <div className="flex items-center gap-1.5 font-mono-term text-xs">
              <span className="text-[var(--mist)] tabular-nums">
                {String(currentIdx + 1).padStart(2, '0')} / {String(visible.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => stepProject(-1)}
                className="btn-term !p-1"
                aria-label="Previous project"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => stepProject(1)}
                className="btn-term !p-1"
                aria-label="Next project"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          }
        >
          <div className="p-3.5 border-b border-[var(--line-soft)] flex flex-wrap gap-1.5">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFilter(f.id);
                  const nextList =
                    f.id === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === f.id);
                  if (nextList.length > 0 && !nextList.some((p) => p.id === selectedId)) {
                    setSelectedId(nextList[0].id);
                  }
                }}
                className={`flag-btn ${filter === f.id ? 'is-active' : ''}`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse font-mono-term text-xs">
              <thead>
                <tr className="border-b border-[var(--line)] text-[10px] tracking-widest uppercase text-[var(--mist)] text-left">
                  <th className="py-2.5 pl-4 pr-2 font-medium">IDX</th>
                  <th className="py-2.5 px-2 font-medium">TYPE</th>
                  <th className="py-2.5 px-2 font-medium">PROJECT</th>
                  <th className="py-2.5 pl-2 pr-4 font-medium text-right">TARGET</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((proj) => {
                  const active = current?.id === proj.id;
                  return (
                    <tr
                      key={proj.id}
                      onClick={() => setSelectedId(proj.id)}
                      className={`ls-row ${active ? 'is-active' : ''}`}
                    >
                      <td className="py-3 pl-4 pr-2 text-[var(--mist)] tabular-nums">
                        #{proj.index}
                      </td>
                      <td className="py-3 px-2">
                        <span className="text-[10px] uppercase tracking-wider text-[var(--accent-text)] font-semibold">
                          {proj.category}
                        </span>
                      </td>
                      <td className="py-3 px-2">
                        <div className="text-[var(--ink)] font-medium">{proj.name}</div>
                        <div className="text-[10px] text-[var(--mist)] mt-0.5 truncate max-w-[260px]">
                          {proj.stack.slice(0, 4).join(' · ')}
                        </div>
                      </td>
                      <td className="py-3 pl-2 pr-4 text-right">
                        <span
                          className={`inline-block px-1.5 py-0.5 rounded-[2px] border text-[10px] tracking-wider ${
                            proj.category === 'work'
                              ? 'border-[var(--jade)]/50 text-[var(--jade)] bg-[var(--jade-tint)]'
                              : 'border-[var(--line)] text-[var(--ink-2)] bg-[var(--raised)]'
                          }`}
                        >
                          {proj.badge}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="px-4 py-2.5 border-t border-[var(--line)] bg-[var(--sunk)] flex items-center justify-between font-mono-term text-[11px] text-[var(--mist)]">
            <span>
              {visible.length} entries · {PROJECTS.filter((p) => p.repoUrl).length} public repos
            </span>
            <span>SELECT ROW OR USE &lt; &gt;</span>
          </div>
        </WindowFrame>

        {current ? (
          <WindowFrame
            tag="README"
            command={`cat projects/${current.slug}/README.md`}
            className="lg:col-span-6"
            rightSlot={
              <span className="font-mono-term text-[11px] text-[var(--jade)]">
                {current.status}
              </span>
            }
          >
            <div className="p-4 sm:p-5 space-y-4">
              <div className="hud-frame border border-[var(--line)] rounded-[2px] bg-[var(--sunk)] p-4">
                <div className="flex items-center justify-between font-mono-term text-[10px] tracking-wider text-[var(--mist)] mb-3">
                  <span>ENTRY #{current.index} // {current.category.toUpperCase()}</span>
                  <span>{current.year}</span>
                </div>
                <pre className="m-0 overflow-x-auto font-mono-term text-[11px] sm:text-xs leading-relaxed text-[var(--accent-text)]">
                  {current.asciiArt.join('\n')}
                </pre>
              </div>

              <div>
                <div className="font-mono-term text-xs text-[var(--jade)] mb-1">
                  {current.role}
                </div>
                <h2 className="font-term-disp text-xl sm:text-2xl font-bold text-[var(--ink)] leading-tight">
                  {current.name}
                </h2>
              </div>

              <div className="grid grid-cols-[96px_1fr] gap-y-1.5 font-mono-term text-xs border-y border-[var(--line-soft)] py-3">
                <span className="text-[var(--mist)]">status</span>
                <span className="text-[var(--jade)]">{current.status}</span>
                <span className="text-[var(--mist)]">timeline</span>
                <span className="text-[var(--ink)]">{current.year}</span>
                <span className="text-[var(--mist)]">stack</span>
                <div className="flex flex-wrap gap-1.5">
                  {current.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-1.5 py-0.5 rounded-[2px] border border-[var(--line)] bg-[var(--sunk)] text-[11px] text-[var(--ink-2)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <p className="font-prose text-[14.5px] text-[var(--ink)] leading-relaxed m-0">
                {current.summary}
              </p>

              <ul className="space-y-1.5 pl-0 list-none m-0">
                {current.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 font-prose text-sm text-[var(--ink-2)] leading-snug"
                  >
                    <span className="font-mono-term text-[var(--accent-text)] shrink-0 mt-0.5">
                      &gt;
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {current.cloneCmd && current.repoUrl ? (
                <div className="term-box flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs overflow-x-auto">
                    <span className="text-[var(--accent-text)] select-none">$ </span>
                    <span className="text-[var(--ink)]">{current.cloneCmd}</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopyClone(current.cloneCmd!)}
                      className="btn-term !py-1 !px-2 !text-[11px]"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-[var(--jade)]" /> COPIED
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" /> COPY
                        </>
                      )}
                    </button>
                    <a
                      href={current.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-accent !py-1 !px-2.5 !text-[11px] no-underline"
                    >
                      <GitHubIcon className="w-3.5 h-3.5" />
                      <span>GITHUB</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ) : (
                <div className="term-box flex items-center justify-between gap-2 text-xs">
                  <span className="text-[var(--ink-2)]">
                    <span className="text-[var(--accent-text)]">$ </span>
                    {current.category === 'work'
                      ? 'access: private production repositories (currently working)'
                      : 'source: local archive / competition build'}
                  </span>
                  <FolderGit2 className="w-4 h-4 text-[var(--mist)] shrink-0" />
                </div>
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-[var(--line)] bg-[var(--sunk)] flex items-center justify-between font-mono-term text-xs text-[var(--mist)]">
              <span>SECTOR 02 // PROJECT ARCHIVE</span>
              <button
                type="button"
                onClick={() => onNavigate('ctf')}
                className="flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--accent-text)] cursor-pointer bg-transparent border-0 font-mono-term text-xs font-semibold"
              >
                <span>CTF LOG</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </WindowFrame>
        ) : null}
      </div>
    </div>
  );
}
