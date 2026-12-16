import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Cpu,
  ExternalLink,
  FolderGit2,
} from 'lucide-react';
import { WindowFrame } from '../components/WindowFrame';
import { CtfTimeIcon, OsuIcon, RobloxIcon } from '../components/BrandIcons';
import {
  CTF_RECORDS,
  CTF_TEAM,
  OSU_PROFILE,
  PROFILE,
  PROJECTS,
  ROBLOX_PROFILE,
  SKILL_DOMAINS,
} from '../data/profile';
import type { RouteId } from '../lib/router';

interface AboutPageProps {
  onNavigate: (id: RouteId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="flex-1 flex flex-col min-h-0">
      <WindowFrame
        tag="SEC 01"
        command="man 7 about — LovterrSH operator dossier"
        hud
        className="flex-1 min-h-0"
        bodyClassName="flex flex-col min-h-0"
        rightSlot={
          <span className="font-mono-term text-[11px] text-[var(--jade)] flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--jade)] pulse-dot" />
            CURRENTLY WORKING
          </span>
        }
      >
        <div className="flex-1 min-h-0 overflow-y-auto p-2.5 [@media(min-height:860px)]:p-5 flex flex-col justify-between gap-2.5 [@media(min-height:860px)]:gap-4">
          {/* Top 2-column row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 [@media(min-height:860px)]:gap-4">
            {/* Left: Identity & Man-page bio */}
            <div className="lg:col-span-6 border border-[var(--line)] rounded-[3px] bg-[var(--raised)] p-2.5 [@media(min-height:860px)]:p-4 flex flex-col justify-between gap-2 [@media(min-height:860px)]:gap-4">
              <div className="space-y-2 [@media(min-height:860px)]:space-y-3.5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 [@media(min-height:860px)]:w-14 [@media(min-height:860px)]:h-14 rounded-[2px] border border-[var(--accent)]/60 bg-[var(--sunk)] overflow-hidden shrink-0">
                      <img
                        src={PROFILE.avatar}
                        alt={PROFILE.handle}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h1 className="font-term-disp text-xl [@media(min-height:860px)]:text-2xl font-bold text-[var(--ink)] leading-tight">
                          {PROFILE.handle}
                        </h1>
                        <span className="seal-tag-subtle">ID</span>
                      </div>
                      <p className="font-mono-term text-[11px] [@media(min-height:860px)]:text-xs text-[var(--ink-2)] mt-0.5">
                        {PROFILE.realName} · {PROFILE.osEnv}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 [@media(min-height:860px)]:px-2.5 [@media(min-height:860px)]:py-1 rounded-[2px] font-mono-term text-[10.5px] [@media(min-height:860px)]:text-[11px] bg-[var(--jade-tint)] text-[var(--jade)] border border-[var(--jade)]/40">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--jade)]" />
                    INDONESIA / ON-SITE
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="font-mono-term text-[10px] [@media(min-height:860px)]:text-[11px] tracking-widest uppercase text-[var(--accent-text)] font-bold">
                    NAME &amp; SYNOPSIS
                  </div>
                  <p className="font-prose text-[var(--ink)] text-[13px] [@media(min-height:860px)]:text-[14.5px] leading-snug [@media(min-height:860px)]:leading-relaxed m-0">
                    {PROFILE.bio}
                  </p>
                </div>

                <div className="term-box !py-2 text-[11px] [@media(min-height:860px)]:text-xs space-y-0.5 [@media(min-height:860px)]:space-y-1">
                  <div className="flex flex-wrap gap-x-2.5 gap-y-0.5">
                    <span className="text-[var(--mist)]">work:</span>
                    <span className="text-[var(--jade)]">
                      Currently Working @ {PROFILE.company}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-x-2.5 gap-y-0.5">
                    <span className="text-[var(--mist)]">role:</span>
                    <span className="text-[var(--ink)]">{PROFILE.shortRole}</span>
                  </div>
                  <div className="flex flex-wrap gap-x-2.5 gap-y-0.5">
                    <span className="text-[var(--mist)]">school:</span>
                    <span className="text-[var(--ink-2)]">{PROFILE.education}</span>
                  </div>
                  <div className="flex flex-wrap gap-x-2.5 gap-y-0.5">
                    <span className="text-[var(--mist)]">handles:</span>
                    <span className="text-[var(--ink-2)]">
                      GitHub: <span className="text-[var(--ink)]">LovterrSH</span> · CTF:{' '}
                      <span className="text-[var(--ink)]">Lovter</span> · Discord:{' '}
                      <span className="text-[var(--ink)]">{PROFILE.discord}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'projects', label: 'PROJECTS', icon: FolderGit2 },
                    { id: 'ctf', label: 'CTF LOG', icon: CtfTimeIcon },
                    { id: 'osu', label: 'OSU! 4K', icon: OsuIcon },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className="flex items-center justify-between px-2.5 py-1.5 [@media(min-height:860px)]:py-2 rounded-[2px] border border-[var(--line)] bg-[var(--sunk)] hover:border-[var(--accent)] text-[var(--ink)] font-mono-term text-[11px] [@media(min-height:860px)]:text-xs cursor-pointer transition-colors group"
                    >
                      <span className="flex items-center gap-1.5 truncate">
                        <Icon className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--mist)] group-hover:text-[var(--accent-text)] shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: 4-Domain Skill Matrix */}
            <div className="lg:col-span-6 border border-[var(--line)] rounded-[3px] bg-[var(--raised)] p-2.5 [@media(min-height:860px)]:p-4 flex flex-col gap-2 [@media(min-height:860px)]:gap-3.5">
              <div className="flex items-center justify-between border-b border-[var(--line-soft)] pb-1.5 [@media(min-height:860px)]:pb-2">
                <div className="flex items-center gap-2 font-mono-term text-xs font-bold tracking-wider text-[var(--ink)]">
                  <Cpu className="w-3.5 h-3.5 text-[var(--accent-text)]" />
                  <span>SKILL MATRIX // TOOLKIT</span>
                </div>
                <span className="font-mono-term text-[11px] text-[var(--mist)]">4 DOMAINS</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 [@media(min-height:860px)]:gap-2.5 flex-1">
                {SKILL_DOMAINS.map((domain) => (
                  <div
                    key={domain.title}
                    className="border border-[var(--line-soft)] rounded-[2px] bg-[var(--sunk)] p-2 [@media(min-height:860px)]:p-3 space-y-1 [@media(min-height:860px)]:space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-term text-[10.5px] [@media(min-height:860px)]:text-[11px] font-bold tracking-wider text-[var(--accent-text)]">
                        {domain.title}
                      </span>
                      <span className="font-mono-term text-[10px] text-[var(--mist)]">
                        [{domain.tag}]
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1 [@media(min-height:860px)]:gap-1.5">
                      {domain.items.map((skill) => (
                        <span
                          key={skill}
                          className="px-1.5 [@media(min-height:860px)]:px-2 py-0.5 rounded-[2px] border border-[var(--line)] bg-[var(--raised)] font-mono-term text-[10.5px] [@media(min-height:860px)]:text-[11px] text-[var(--ink-2)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom 3-Column Telemetry */}
          <div className="space-y-1 [@media(min-height:860px)]:space-y-2.5">
            <div className="font-mono-term text-[10px] [@media(min-height:860px)]:text-[11px] tracking-widest uppercase text-[var(--mist)]">
              CURRENT SNAPSHOT // TELEMETRY
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 [@media(min-height:860px)]:gap-3">
              <div className="border border-[var(--line)] rounded-[3px] bg-[var(--raised)] p-2.5 [@media(min-height:860px)]:p-3.5 space-y-1.5 [@media(min-height:860px)]:space-y-2">
                <div className="flex items-center gap-2 font-mono-term text-[10.5px] [@media(min-height:860px)]:text-[11px] font-bold tracking-wider text-[var(--accent-text)]">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>CURRENT OCCUPATION &amp; PROFILES</span>
                </div>
                <div className="space-y-1.5">
                  <div className="px-2 py-1.5 [@media(min-height:860px)]:p-2 rounded-[2px] border border-[var(--line-soft)] bg-[var(--sunk)]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-term text-xs font-semibold text-[var(--ink)]">
                        {PROFILE.company}
                      </span>
                      <span className="font-mono-term text-[10px] text-[var(--jade)]">
                        WORKING
                      </span>
                    </div>
                    <div className="text-[11px] [@media(min-height:860px)]:text-xs text-[var(--ink-2)] mt-0.5">
                      Backend Engineer · occasional full-stack
                    </div>
                  </div>
                  <a
                    href={ROBLOX_PROFILE.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between px-2 py-1.5 [@media(min-height:860px)]:p-2 rounded-[2px] border border-[var(--line-soft)] bg-[var(--sunk)] hover:border-[var(--accent)] transition-colors no-underline"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <RobloxIcon className="w-4 h-4 text-[var(--accent-text)] shrink-0" />
                      <div className="min-w-0">
                        <div className="font-mono-term text-xs font-semibold text-[var(--ink)] truncate">
                          Roblox — {ROBLOX_PROFILE.displayName}
                        </div>
                        <div className="text-[11px] [@media(min-height:860px)]:text-xs text-[var(--ink-2)] mt-0.5 truncate">
                          {ROBLOX_PROFILE.username} · ID #{ROBLOX_PROFILE.userId}
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0" />
                  </a>
                </div>
              </div>

              <div className="border border-[var(--line)] rounded-[3px] bg-[var(--raised)] p-2.5 [@media(min-height:860px)]:p-3.5 space-y-1.5 [@media(min-height:860px)]:space-y-2">
                <div className="flex items-center justify-between font-mono-term text-[10.5px] [@media(min-height:860px)]:text-[11px] font-bold tracking-wider text-[var(--accent-text)]">
                  <span className="flex items-center gap-2">
                    <CtfTimeIcon className="w-3.5 h-3.5" />
                    <span>COMPETITIVE HIGHLIGHTS</span>
                  </span>
                  <span className="text-[var(--gold)]">{CTF_TEAM.countryRank2026} ID</span>
                </div>
                <div className="space-y-1 [@media(min-height:860px)]:space-y-1.5">
                  {CTF_RECORDS.slice(0, 2).map((rec) => (
                    <button
                      key={rec.id}
                      type="button"
                      onClick={() => onNavigate('ctf')}
                      className="w-full text-left px-2 py-1 [@media(min-height:860px)]:p-2 rounded-[2px] border border-[var(--line-soft)] bg-[var(--sunk)] hover:border-[var(--accent)] cursor-pointer transition-colors flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="font-mono-term text-xs font-semibold text-[var(--ink)] truncate">
                          {rec.event}
                        </div>
                        <div className="text-[10px] [@media(min-height:860px)]:text-[10.5px] font-mono-term text-[var(--mist)]">
                          {rec.team} · {rec.ratingPoints ? `${rec.ratingPoints} rating` : rec.year}
                        </div>
                      </div>
                      <span className="font-mono-term text-xs font-bold text-[var(--gold)] shrink-0">
                        {rec.place}
                      </span>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => onNavigate('osu')}
                    className="w-full text-left px-2 py-1 [@media(min-height:860px)]:p-2 rounded-[2px] border border-[var(--line-soft)] bg-[var(--sunk)] hover:border-[var(--accent)] cursor-pointer transition-colors flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <OsuIcon className="w-4 h-4 text-[var(--jade)] shrink-0" />
                      <div className="min-w-0">
                        <div className="font-mono-term text-xs font-semibold text-[var(--ink)]">
                          {OSU_PROFILE.mode}
                        </div>
                        <div className="text-[10px] [@media(min-height:860px)]:text-[10.5px] font-mono-term text-[var(--mist)]">
                          {OSU_PROFILE.pp} pp · {OSU_PROFILE.accuracy} acc
                        </div>
                      </div>
                    </div>
                    <span className="font-mono-term text-xs font-bold text-[var(--jade)]">
                      {OSU_PROFILE.countryRank} ID
                    </span>
                  </button>
                </div>
              </div>

              <div className="border border-[var(--line)] rounded-[3px] bg-[var(--raised)] p-2.5 [@media(min-height:860px)]:p-3.5 space-y-1.5 [@media(min-height:860px)]:space-y-2">
                <div className="flex items-center gap-2 font-mono-term text-[10.5px] [@media(min-height:860px)]:text-[11px] font-bold tracking-wider text-[var(--accent-text)]">
                  <FolderGit2 className="w-3.5 h-3.5" />
                  <span>RECENT PROJECTS</span>
                </div>
                <div className="space-y-1 [@media(min-height:860px)]:space-y-1.5">
                  {PROJECTS.slice(0, 3).map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => onNavigate('projects')}
                      className="w-full text-left px-2 py-1 [@media(min-height:860px)]:p-2 rounded-[2px] border border-[var(--line-soft)] bg-[var(--sunk)] hover:border-[var(--accent)] cursor-pointer transition-colors"
                    >
                      <div className="font-mono-term text-xs font-semibold text-[var(--ink)] truncate">
                        {proj.name}
                      </div>
                      <div className="font-mono-term text-[10px] text-[var(--mist)] truncate">
                        {proj.stack.slice(0, 4).join(' · ')}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 py-2 border-t border-[var(--line)] bg-[var(--sunk)] flex items-center justify-between font-mono-term text-xs text-[var(--mist)] shrink-0">
          <span>SECTOR 01 // LOVTERRSH DOSSIER</span>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--accent-text)] cursor-pointer bg-transparent border-0 font-mono-term text-xs font-semibold"
          >
            <span>PROJECTS</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </WindowFrame>
    </div>
  );
}
