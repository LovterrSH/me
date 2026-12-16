import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Mail,
  Send,
  Terminal,
} from 'lucide-react';
import { WindowFrame } from '../components/WindowFrame';
import { DiscordIcon, SocialBrandIcon } from '../components/BrandIcons';
import { PROFILE, SOCIALS } from '../data/profile';
import type { RouteId } from '../lib/router';

interface ContactPageProps {
  onNavigate: (id: RouteId) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyValue = (val: string, id: string) => {
    void navigator.clipboard?.writeText(val);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subj = subject.trim() || `Project Inquiry from ${name.trim() || 'Client'}`;
    const body = [
      `From: ${name.trim() || 'Anonymous'} (${email.trim() || 'no email provided'})`,
      '',
      message.trim(),
    ].join('\n');

    void navigator.clipboard?.writeText(`To: ${PROFILE.email}\nSubject: ${subj}\n\n${body}`);
    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setSentNotice('Opened your mail client and copied the formatted message to clipboard.');
  };

  return (
    <div className="space-y-4">
      <WindowFrame
        tag="SEC 06"
        command="./contact --channel=direct --tz=UTC+7"
        hud
        rightSlot={
          <span className="inline-flex items-center gap-1.5 font-mono-term text-[11px] text-[var(--jade)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--jade)] pulse-dot" />
            ONLINE
          </span>
        }
      >
        <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left column: Availability + Social Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="border border-[var(--line)] rounded-[2px] bg-[var(--sunk)] p-4 space-y-2.5">
              <div className="flex items-center gap-2 font-mono-term text-xs font-bold tracking-wider text-[var(--accent-text)]">
                <Terminal className="w-3.5 h-3.5" />
                <span>AVAILABILITY</span>
              </div>
              <p className="font-prose text-sm text-[var(--ink)] leading-relaxed m-0">
                Currently working as a Backend Engineer. Open for web project inquiries — backend
                APIs, microservices, or occasional full-stack builds.
              </p>
              <div className="pt-1 font-mono-term text-[11px] text-[var(--mist)] flex flex-wrap justify-between gap-2">
                <span>LOCATION: {PROFILE.location.toUpperCase()}</span>
                <span className="text-[var(--jade)]">{PROFILE.timezone}</span>
              </div>
            </div>

            <div className="border border-[var(--line)] rounded-[2px] bg-[var(--raised)] p-4 space-y-2.5">
              <div className="font-mono-term text-xs font-bold tracking-wider uppercase text-[var(--mist)]">
                SOCIAL CHANNELS
              </div>
              <div className="space-y-2">
                {SOCIALS.map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-[2px] border border-[var(--line)] bg-[var(--sunk)] hover:border-[var(--accent)] transition-colors no-underline group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-7 h-7 rounded-[2px] border border-[var(--line)] bg-[var(--raised)] group-hover:border-[var(--accent)] text-[var(--accent-text)] flex items-center justify-center shrink-0 transition-colors">
                        <SocialBrandIcon id={s.id} className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono-term text-xs font-semibold text-[var(--ink)] group-hover:text-[var(--accent-text)] transition-colors">
                            {s.label}
                          </span>
                          <span className="font-mono-term text-[11px] text-[var(--mist)] truncate">
                            {s.handle}
                          </span>
                        </div>
                        <div className="font-mono-term text-[10px] text-[var(--ink-2)] mt-0.5 truncate">
                          {s.note}
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0" />
                  </a>
                ))}

                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.discord, 'discord')}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-[2px] border border-[var(--line)] bg-[var(--sunk)] hover:border-[var(--accent)] cursor-pointer transition-colors text-left group"
                >
                  <div className="flex items-center gap-2.5 font-mono-term text-xs">
                    <span className="w-7 h-7 rounded-[2px] border border-[var(--line)] bg-[var(--raised)] group-hover:border-[var(--accent)] text-[var(--azure)] flex items-center justify-center shrink-0 transition-colors">
                      <DiscordIcon className="w-4 h-4" />
                    </span>
                    <span className="font-semibold text-[var(--ink)]">Discord</span>
                    <span className="text-[var(--ink-2)]">{PROFILE.discord}</span>
                  </div>
                  <span className="font-mono-term text-[10px] text-[var(--mist)] inline-flex items-center gap-1">
                    {copiedId === 'discord' ? (
                      <>
                        <Check className="w-3 h-3 text-[var(--jade)]" /> COPIED
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> COPY
                      </>
                    )}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.email, 'email')}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-[2px] border border-[var(--line)] bg-[var(--sunk)] hover:border-[var(--accent)] cursor-pointer transition-colors text-left group"
                >
                  <div className="flex items-center gap-2.5 font-mono-term text-xs min-w-0">
                    <span className="w-7 h-7 rounded-[2px] border border-[var(--line)] bg-[var(--raised)] group-hover:border-[var(--accent)] text-[var(--accent-text)] flex items-center justify-center shrink-0 transition-colors">
                      <Mail className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-[var(--ink)] truncate">{PROFILE.email}</span>
                  </div>
                  <span className="font-mono-term text-[10px] text-[var(--mist)] inline-flex items-center gap-1 shrink-0">
                    {copiedId === 'email' ? (
                      <>
                        <Check className="w-3 h-3 text-[var(--jade)]" /> COPIED
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> COPY
                      </>
                    )}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Right column: Direct Inquiry Form */}
          <div className="lg:col-span-7 border border-[var(--line)] rounded-[2px] bg-[var(--raised)] p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between border-b border-[var(--line-soft)] pb-3">
              <div>
                <h2 className="font-term-disp text-xl font-bold text-[var(--ink)]">
                  $ ./send-inquiry
                </h2>
                <div className="font-mono-term text-xs text-[var(--mist)] mt-0.5">
                  PROJECT &amp; ENGINEERING INQUIRY // MAILTO + CLIPBOARD
                </div>
              </div>
              <span className="font-mono-term text-[11px] text-[var(--ink-2)] px-2 py-0.5 border border-[var(--line)] rounded-[2px] bg-[var(--sunk)]">
                SMTP / CLIENT
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 flex-1 flex flex-col">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <label className="block space-y-1.5">
                  <span className="font-mono-term text-[11px] uppercase tracking-wider text-[var(--mist)]">
                    NAME / ORGANIZATION
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name or company..."
                    className="w-full term-box !py-2.5 outline-none focus:border-[var(--accent)]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="font-mono-term text-[11px] uppercase tracking-wider text-[var(--mist)]">
                    RETURN EMAIL
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full term-box !py-2.5 outline-none focus:border-[var(--accent)]"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="font-mono-term text-[11px] uppercase tracking-wider text-[var(--mist)]">
                  SUBJECT
                </span>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Web project, backend API, or full-stack inquiry..."
                  className="w-full term-box !py-2.5 outline-none focus:border-[var(--accent)]"
                />
              </label>

              <label className="block space-y-1.5 flex-1">
                <span className="font-mono-term text-[11px] uppercase tracking-wider text-[var(--mist)]">
                  PROJECT BRIEF // MESSAGE
                </span>
                <textarea
                  required
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your web project, backend architecture, tech stack, or timeline..."
                  className="w-full term-box !py-2.5 resize-y outline-none focus:border-[var(--accent)]"
                />
              </label>

              {sentNotice ? (
                <div className="term-box !py-2 text-xs text-[var(--jade)]">
                  [ ok ] {sentNotice}
                </div>
              ) : null}

              <button type="submit" className="btn-accent w-full !py-2.5">
                <Send className="w-3.5 h-3.5" />
                <span>$ ./transmit-packet</span>
              </button>
            </form>
          </div>
        </div>

        <div className="px-4 py-2.5 border-t border-[var(--line)] bg-[var(--sunk)] flex items-center justify-between font-mono-term text-xs text-[var(--mist)]">
          <span>DIRECT CONTACT // INDONESIA UTC+7</span>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--accent-text)] cursor-pointer bg-transparent border-0 font-mono-term text-xs font-semibold"
          >
            <span>ABOUT</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </WindowFrame>
    </div>
  );
}
