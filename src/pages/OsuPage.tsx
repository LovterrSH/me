import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  ExternalLink,
  Gamepad2,
  Music2,
  Trophy,
} from 'lucide-react';
import { WindowFrame } from '../components/WindowFrame';
import { OsuIcon, RobloxIcon } from '../components/BrandIcons';
import { OSU_PROFILE, OSU_TOP_PLAYS, ROBLOX_PROFILE } from '../data/profile';
import type { RouteId } from '../lib/router';

interface OsuPageProps {
  onNavigate: (id: RouteId) => void;
}

type PlayFilter = 'all' | '600pp' | 'hd' | 'ht' | 'nm';

export function OsuPage({ onNavigate }: OsuPageProps) {
  const [filter, setFilter] = useState<PlayFilter>('all');
  const [rbxImgOk, setRbxImgOk] = useState(true);

  const visiblePlays = useMemo(() => {
    switch (filter) {
      case 'all':
        return OSU_TOP_PLAYS;
      case '600pp':
        return OSU_TOP_PLAYS.filter((p) => p.pp >= 600);
      case 'hd':
        return OSU_TOP_PLAYS.filter((p) => p.mods.includes('HD'));
      case 'ht':
        return OSU_TOP_PLAYS.filter((p) => p.mods.includes('HT'));
      case 'nm':
        return OSU_TOP_PLAYS.filter((p) => !p.mods.includes('HT') && !p.mods.includes('HD'));
    }
  }, [filter]);

  return (
    <div className="space-y-4">
      <WindowFrame
        tag="SEC 04"
        command={`osu --stat --user ${OSU_PROFILE.userId} --mode mania`}
        hud
        rightSlot={
          <a
            href={OSU_PROFILE.url}
            target="_blank"
            rel="noreferrer"
            className="btn-accent !py-0.5 !px-2.5 !text-[10px] no-underline"
          >
            <OsuIcon className="w-3.5 h-3.5" />
            <span>OSU! PROFILE</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        }
      >
        <div className="p-4 sm:p-5 space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {[
              { label: 'GLOBAL RANK', value: OSU_PROFILE.globalRank, tone: 'text-[var(--gold)]' },
              { label: 'INDONESIA', value: OSU_PROFILE.countryRank, tone: 'text-[var(--accent-text)]' },
              { label: 'PERFORMANCE', value: `${OSU_PROFILE.pp} pp`, tone: 'text-[var(--ink)]' },
              { label: 'ACCURACY', value: OSU_PROFILE.accuracy, tone: 'text-[var(--jade)]' },
              { label: 'PLAY COUNT', value: OSU_PROFILE.playCount, tone: 'text-[var(--azure)]' },
              { label: 'PLAY TIME', value: OSU_PROFILE.playTime, tone: 'text-[var(--ink-2)]' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="border border-[var(--line)] rounded-[2px] bg-[var(--sunk)] p-3"
              >
                <div className="font-mono-term text-[10px] tracking-widest uppercase text-[var(--mist)]">
                  {stat.label}
                </div>
                <div className={`font-mono-term text-base sm:text-lg font-bold mt-1 tabular-nums ${stat.tone}`}>
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          <div className="term-box flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-term">
              <span>
                <span className="text-[var(--mist)]">player: </span>
                <span className="text-[var(--ink)] font-semibold">{OSU_PROFILE.username}</span>
              </span>
              <span>
                <span className="text-[var(--mist)]">mode: </span>
                <span className="text-[var(--accent-text)]">{OSU_PROFILE.mode}</span>
              </span>
              <span>
                <span className="text-[var(--mist)]">max combo: </span>
                <span className="text-[var(--gold)]">{OSU_PROFILE.maxCombo}x</span>
              </span>
              <span>
                <span className="text-[var(--mist)]">level: </span>
                <span className="text-[var(--ink)]">
                  Lv.{OSU_PROFILE.level} ({OSU_PROFILE.levelProgress}%)
                </span>
              </span>
              <span>
                <span className="text-[var(--mist)]">medals: </span>
                <span className="text-[var(--jade)]">{OSU_PROFILE.medals}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono-term text-[11px]">
              <span className="px-1.5 py-0.5 rounded-[2px] border border-[var(--line)] bg-[var(--raised)] text-[var(--ink)]">
                SS+ <strong>{OSU_PROFILE.grades.ssh}</strong>
              </span>
              <span className="px-1.5 py-0.5 rounded-[2px] border border-[var(--line)] bg-[var(--raised)] text-[var(--gold)]">
                SS <strong>{OSU_PROFILE.grades.ss}</strong>
              </span>
              <span className="px-1.5 py-0.5 rounded-[2px] border border-[var(--line)] bg-[var(--raised)] text-[var(--accent-text)]">
                S+ <strong>{OSU_PROFILE.grades.sh}</strong>
              </span>
              <span className="px-1.5 py-0.5 rounded-[2px] border border-[var(--line)] bg-[var(--raised)] text-[var(--jade)]">
                S <strong>{OSU_PROFILE.grades.s}</strong>
              </span>
              <span className="px-1.5 py-0.5 rounded-[2px] border border-[var(--line)] bg-[var(--raised)] text-[var(--ink-2)]">
                A <strong>{OSU_PROFILE.grades.a}</strong>
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-2 font-mono-term text-xs font-bold tracking-wider text-[var(--ink)]">
              <Music2 className="w-3.5 h-3.5 text-[var(--accent-text)]" />
              <span>TOP PERFORMANCE CHARTS // 4K</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['all', '--all'],
                  ['600pp', '--600pp+'],
                  ['hd', '--mod=HD'],
                  ['ht', '--mod=HT'],
                  ['nm', '--no-HT/HD'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setFilter(id)}
                  className={`flag-btn !py-1 !px-2.5 !text-[11px] ${filter === id ? 'is-active' : ''}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {visiblePlays.map((play) => (
              <a
                key={play.rank}
                href={play.url}
                target="_blank"
                rel="noreferrer"
                className="group border border-[var(--line)] rounded-[2px] bg-[var(--sunk)] p-3.5 flex flex-col justify-between gap-2.5 hover:border-[var(--accent)] transition-colors no-underline"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono-term text-xs">
                    <span className="text-[var(--mist)] tabular-nums">
                      #{String(play.rank).padStart(2, '0')}
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded-[2px] text-[10px] font-bold border ${
                        play.grade === 'SH'
                          ? 'bg-[var(--accent-tint)] text-[var(--accent-text)] border-[var(--accent)]/50'
                          : play.grade === 'S'
                            ? 'bg-[var(--gold-tint)] text-[var(--gold)] border-[var(--gold)]/50'
                            : 'bg-[var(--jade-tint)] text-[var(--jade)] border-[var(--jade)]/50'
                      }`}
                    >
                      {play.grade === 'SH' ? 'S+' : play.grade}
                    </span>
                    <span className="text-[var(--jade)] font-semibold tabular-nums">
                      {play.accuracy}
                    </span>
                  </div>
                  <div className="text-right font-mono-term leading-tight">
                    <div className="text-sm font-bold text-[var(--accent-text)] tabular-nums">
                      {play.pp} pp
                    </div>
                    <div className="text-[10px] text-[var(--mist)] tabular-nums">
                      weighted {play.weightedPp}pp ({play.weightPct}%)
                    </div>
                  </div>
                </div>

                <div>
                  <div className="font-term-disp text-base font-bold text-[var(--ink)] group-hover:text-[var(--accent-text)] transition-colors leading-snug">
                    {play.title}
                  </div>
                  <div className="font-mono-term text-[11px] text-[var(--ink-2)] mt-0.5 truncate">
                    {play.artist} — <span className="text-[var(--mist)]">{play.difficulty}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[var(--line-soft)] flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    {play.mods.map((mod) => (
                      <span
                        key={mod}
                        className="px-1.5 py-0.5 rounded-[2px] border border-[var(--line)] bg-[var(--raised)] font-mono-term text-[10px] text-[var(--ink-2)]"
                      >
                        {mod}
                      </span>
                    ))}
                  </div>
                  <span className="font-mono-term text-[10px] text-[var(--accent-text)] inline-flex items-center gap-1 group-hover:underline">
                    <span>BEATMAP</span>
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="px-4 py-2.5 border-t border-[var(--line)] bg-[var(--sunk)] flex items-center justify-between font-mono-term text-xs text-[var(--mist)]">
          <span>
            SHOWING {visiblePlays.length} OF {OSU_TOP_PLAYS.length} TOP PLAYS · JOINED {OSU_PROFILE.joined.toUpperCase()}
          </span>
          <button
            type="button"
            onClick={() => onNavigate('tools')}
            className="flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--accent-text)] cursor-pointer bg-transparent border-0 font-mono-term text-xs font-semibold"
          >
            <span>TOOLS</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </WindowFrame>

      {/* Roblox Profile Window */}
      <WindowFrame
        tag="ROBLOX"
        command={`cat gaming/roblox_${ROBLOX_PROFILE.userId}.json`}
        rightSlot={
          <a
            href={ROBLOX_PROFILE.url}
            target="_blank"
            rel="noreferrer"
            className="btn-term !py-0.5 !px-2 !text-[10px] no-underline"
          >
            <RobloxIcon className="w-3 h-3 text-[var(--accent-text)]" />
            <span>OPEN ROBLOX</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        }
      >
        <div className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-[2px] border border-[var(--line)] bg-[var(--sunk)] overflow-hidden shrink-0 flex items-center justify-center">
              {rbxImgOk ? (
                <img
                  src={ROBLOX_PROFILE.headshotUrl}
                  alt={ROBLOX_PROFILE.displayName}
                  onError={() => setRbxImgOk(false)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Gamepad2 className="w-6 h-6 text-[var(--accent-text)]" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-term-disp text-lg font-bold text-[var(--ink)]">
                  {ROBLOX_PROFILE.displayName}
                </h3>
                <span className="font-mono-term text-xs text-[var(--ink-2)]">
                  {ROBLOX_PROFILE.username}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-term text-xs text-[var(--mist)] mt-1">
                <span>
                  friends: <strong className="text-[var(--ink)]">{ROBLOX_PROFILE.friends}</strong>
                </span>
                <span>
                  followers: <strong className="text-[var(--ink)]">{ROBLOX_PROFILE.followers}</strong>
                </span>
                <span>
                  following: <strong className="text-[var(--ink)]">{ROBLOX_PROFILE.following}</strong>
                </span>
                <span>
                  user_id: <strong className="text-[var(--accent-text)]">{ROBLOX_PROFILE.userId}</strong>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={ROBLOX_PROFILE.creation.url}
              target="_blank"
              rel="noreferrer"
              className="btn-term no-underline !text-xs"
            >
              <Trophy className="w-3.5 h-3.5 text-[var(--gold)]" />
              <span>Place: {ROBLOX_PROFILE.creation.name}</span>
            </a>
            <a
              href={ROBLOX_PROFILE.url}
              target="_blank"
              rel="noreferrer"
              className="btn-accent no-underline !text-xs"
            >
              <Award className="w-3.5 h-3.5" />
              <span>VIEW PROFILE</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </WindowFrame>
    </div>
  );
}
