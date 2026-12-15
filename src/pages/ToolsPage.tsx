import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Binary,
  Calculator,
  Check,
  Copy,
  Hash,
  KeyRound,
  Terminal,
} from 'lucide-react';
import { WindowFrame } from '../components/WindowFrame';
import type { RouteId } from '../lib/router';

interface ToolsPageProps {
  onNavigate: (id: RouteId) => void;
}

type ToolTab = 'ctf-codec' | 'osu-snap' | 'hash-xor' | 'cli-ref';

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function hexToText(hex: string): string {
  const clean = hex.replace(/[^0-9a-fA-F]/g, '');
  if (clean.length === 0 || clean.length % 2 !== 0) {
    throw new Error('Hex input must have an even number of hex digits.');
  }
  const bytes = new Uint8Array(clean.length / 2);
  for (let i = 0; i < clean.length; i += 2) {
    bytes[i / 2] = parseInt(clean.slice(i, i + 2), 16);
  }
  return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
}

function rotShift(text: string, shift: number): string {
  const s = ((shift % 26) + 26) % 26;
  return text.replace(/[a-zA-Z]/g, (ch) => {
    const base = ch <= 'Z' ? 65 : 97;
    return String.fromCharCode(((ch.charCodeAt(0) - base + s) % 26) + base);
  });
}

function xorHex(text: string, key: string): { hex: string; ascii: string } {
  if (!key) return { hex: '', ascii: '' };
  const enc = new TextEncoder();
  const data = enc.encode(text);
  const k = enc.encode(key);
  const out = new Uint8Array(data.length);
  for (let i = 0; i < data.length; i++) {
    out[i] = data[i] ^ k[i % k.length];
  }
  const ascii = Array.from(out)
    .map((b) => (b >= 32 && b <= 126 ? String.fromCharCode(b) : '.'))
    .join('');
  return { hex: bytesToHex(out), ascii };
}

const CLI_SNIPPETS = [
  {
    group: 'LINUX // NETWORK',
    title: 'Inspect listening TCP ports and owning processes',
    cmd: "ss -tulpn | awk 'NR==1 || /LISTEN/'",
  },
  {
    group: 'BACKEND // DOCKER',
    title: 'Tail live microservice logs with timestamps',
    cmd: 'docker compose logs -f --tail=100 --timestamps api gateway',
  },
  {
    group: 'BACKEND // GO',
    title: 'Run tests with race detector & coverage profile',
    cmd: 'go test -race -coverprofile=coverage.out ./... && go tool cover -func=coverage.out',
  },
  {
    group: 'CTF // PWN & REV',
    title: 'Inspect ELF protections & dynamic symbols',
    cmd: 'checksec --file=./chall && readelf -sW ./chall | grep -E "FUNC|win|flag"',
  },
  {
    group: 'CTF // CRYPTO',
    title: 'Quick Python modular inverse check',
    cmd: 'python3 -c "from Crypto.Util.number import inverse; print(inverse(65537, phi))"',
  },
  {
    group: 'CTF // FORENSICS',
    title: 'Carve embedded payloads and inspect metadata',
    cmd: 'exiftool target.png && binwalk -e target.png && strings -n 6 target.png | grep -i flag',
  },
];

export function ToolsPage({ onNavigate }: ToolsPageProps) {
  const [tab, setTab] = useState<ToolTab>('ctf-codec');

  const [codecInput, setCodecInput] = useState('LovterrSH{terminal_workbench}');
  const [codecMode, setCodecMode] = useState<
    'b64-enc' | 'b64-dec' | 'hex-enc' | 'hex-dec' | 'url-enc' | 'url-dec' | 'rot13' | 'bin-enc'
  >('b64-enc');
  const [caesarShift, setCaesarShift] = useState(13);

  const [desiredSnap, setDesiredSnap] = useState('4');
  const [baseSnap, setBaseSnap] = useState('1');
  const [bpmInput, setBpmInput] = useState('180');
  const [maniaMax, setManiaMax] = useState('1420');
  const [mania300, setMania300] = useState('510');
  const [mania200, setMania200] = useState('48');
  const [mania100, setMania100] = useState('6');
  const [mania50, setMania50] = useState('1');
  const [maniaMiss, setManiaMiss] = useState('2');
  const [scoreVersion, setScoreVersion] = useState<'v1' | 'v2'>('v1');

  const [xorPlain, setXorPlain] = useState('flag{xor_test}');
  const [xorKey, setXorKey] = useState('lovter');
  const [hashInput, setHashInput] = useState('LovterrSH');
  const [sha256, setSha256] = useState<string>('');
  const [sha1, setSha1] = useState<string>('');

  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyText = (text: string, id: string) => {
    if (!text) return;
    void navigator.clipboard?.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1400);
  };

  const codecOutput = useMemo(() => {
    try {
      const enc = new TextEncoder();
      switch (codecMode) {
        case 'b64-enc': {
          const bytes = enc.encode(codecInput);
          let bin = '';
          bytes.forEach((b) => {
            bin += String.fromCharCode(b);
          });
          return { ok: true, value: btoa(bin) };
        }
        case 'b64-dec': {
          const bin = atob(codecInput.trim());
          const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
          return { ok: true, value: new TextDecoder().decode(bytes) };
        }
        case 'hex-enc':
          return { ok: true, value: bytesToHex(enc.encode(codecInput)) };
        case 'hex-dec':
          return { ok: true, value: hexToText(codecInput) };
        case 'url-enc':
          return { ok: true, value: encodeURIComponent(codecInput) };
        case 'url-dec':
          return { ok: true, value: decodeURIComponent(codecInput) };
        case 'rot13':
          return { ok: true, value: rotShift(codecInput, caesarShift) };
        case 'bin-enc':
          return {
            ok: true,
            value: Array.from(enc.encode(codecInput))
              .map((b) => b.toString(2).padStart(8, '0'))
              .join(' '),
          };
      }
    } catch (err) {
      return {
        ok: false,
        value: err instanceof Error ? err.message : 'Invalid input for selected codec.',
      };
    }
  }, [codecInput, codecMode, caesarShift]);

  const snapResult = useMemo(() => {
    const d = parseFloat(desiredSnap);
    const b = parseFloat(baseSnap);
    const bpm = parseFloat(bpmInput);
    if (!Number.isFinite(d) || !Number.isFinite(b) || !Number.isFinite(bpm) || d <= 0 || b <= 0 || bpm <= 0) {
      return null;
    }
    const equivBpm = (bpm * d) / b;
    const msPerBeat = 60000 / equivBpm;
    const nps = equivBpm / 60;
    return {
      equivBpm: Number(equivBpm.toFixed(3)),
      msPerBeat: Number(msPerBeat.toFixed(2)),
      nps: Number(nps.toFixed(2)),
    };
  }, [desiredSnap, baseSnap, bpmInput]);

  const accResult = useMemo(() => {
    const nMax = Math.max(0, parseInt(maniaMax, 10) || 0);
    const n300 = Math.max(0, parseInt(mania300, 10) || 0);
    const n200 = Math.max(0, parseInt(mania200, 10) || 0);
    const n100 = Math.max(0, parseInt(mania100, 10) || 0);
    const n50 = Math.max(0, parseInt(mania50, 10) || 0);
    const n0 = Math.max(0, parseInt(maniaMiss, 10) || 0);
    const total = nMax + n300 + n200 + n100 + n50 + n0;
    if (total === 0) return null;
    const acc =
      scoreVersion === 'v1'
        ? ((300 * (nMax + n300) + 200 * n200 + 100 * n100 + 50 * n50) / (300 * total)) * 100
        : ((305 * nMax + 300 * n300 + 200 * n200 + 100 * n100 + 50 * n50) / (305 * total)) * 100;
    const ratio = n300 > 0 ? (nMax / n300).toFixed(2) : nMax > 0 ? '∞' : '0.00';
    return { total, acc: acc.toFixed(2), ratio };
  }, [maniaMax, mania300, mania200, mania100, mania50, maniaMiss, scoreVersion]);

  const xorOut = useMemo(() => xorHex(xorPlain, xorKey), [xorPlain, xorKey]);

  const computeHashes = async () => {
    const data = new TextEncoder().encode(hashInput);
    const [d256, d1] = await Promise.all([
      crypto.subtle.digest('SHA-256', data),
      crypto.subtle.digest('SHA-1', data),
    ]);
    setSha256(bytesToHex(new Uint8Array(d256)));
    setSha1(bytesToHex(new Uint8Array(d1)));
  };

  const activeLabel =
    tab === 'ctf-codec'
      ? 'CTF CODEC'
      : tab === 'osu-snap'
        ? 'OSU! TIMING & ACC'
        : tab === 'hash-xor'
          ? 'HASH & XOR'
          : 'CLI CHEATSHEET';

  return (
    <div className="space-y-4">
      <WindowFrame
        tag="SEC 05"
        command="./tools --interactive --local-only"
        hud
        rightSlot={
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'ctf-codec', label: 'CTF CODEC', icon: Binary },
                { id: 'osu-snap', label: 'OSU! CALC', icon: Calculator },
                { id: 'hash-xor', label: 'HASH / XOR', icon: KeyRound },
                { id: 'cli-ref', label: 'CLI REF', icon: Terminal },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] font-mono-term text-[11px] border cursor-pointer transition-colors ${
                    active
                      ? 'bg-[var(--accent)] text-[var(--on-accent)] border-[var(--accent)] font-bold'
                      : 'bg-[var(--raised)] text-[var(--ink-2)] border-[var(--line)] hover:text-[var(--ink)]'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        }
      >
        <div className="p-4 sm:p-6">
          {tab === 'ctf-codec' ? (
            <div className="max-w-4xl mx-auto space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--line-soft)] pb-3">
                <div>
                  <h1 className="font-term-disp text-xl font-bold text-[var(--ink)]">
                    $ ctf-codec --transform
                  </h1>
                  <p className="text-xs font-mono-term text-[var(--ink-2)] mt-0.5">
                    Client-side Web Crypto &amp; byte transforms — zero network calls.
                  </p>
                </div>
                <span className="seal-tag-subtle">OFFLINE</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['b64-enc', '--b64-encode'],
                    ['b64-dec', '--b64-decode'],
                    ['hex-enc', '--to-hex'],
                    ['hex-dec', '--from-hex'],
                    ['url-enc', '--url-encode'],
                    ['url-dec', '--url-decode'],
                    ['rot13', '--caesar'],
                    ['bin-enc', '--to-binary'],
                  ] as const
                ).map(([m, label]) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setCodecMode(m)}
                    className={`flag-btn ${codecMode === m ? 'is-active' : ''}`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {codecMode === 'rot13' ? (
                <div className="flex items-center gap-3 font-mono-term text-xs">
                  <label htmlFor="caesar-shift" className="text-[var(--ink-2)]">
                    SHIFT: <span className="text-[var(--accent-text)] font-bold">ROT-{caesarShift}</span>
                  </label>
                  <input
                    id="caesar-shift"
                    type="range"
                    min={1}
                    max={25}
                    value={caesarShift}
                    onChange={(e) => setCaesarShift(Number(e.target.value))}
                    className="accent-[var(--accent)]"
                  />
                </div>
              ) : null}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="codec-in"
                    className="block font-mono-term text-[11px] uppercase tracking-wider text-[var(--mist)]"
                  >
                    STDIN // INPUT
                  </label>
                  <textarea
                    id="codec-in"
                    rows={6}
                    value={codecInput}
                    onChange={(e) => setCodecInput(e.target.value)}
                    className="w-full term-box resize-y outline-none focus:border-[var(--accent)]"
                    spellCheck={false}
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-term text-[11px] uppercase tracking-wider text-[var(--mist)]">
                      STDOUT // RESULT
                    </span>
                    <button
                      type="button"
                      disabled={!codecOutput.ok}
                      onClick={() => copyText(codecOutput.value, 'codec')}
                      className="btn-term !py-0.5 !px-2 !text-[11px]"
                    >
                      {copiedId === 'codec' ? (
                        <>
                          <Check className="w-3 h-3 text-[var(--jade)]" />
                          <span>COPIED</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>COPY</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div
                    className={`term-box min-h-[146px] break-all whitespace-pre-wrap ${
                      codecOutput.ok ? 'text-[var(--jade)]' : 'text-[var(--gold)]'
                    }`}
                  >
                    {codecOutput.value || '—'}
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {tab === 'osu-snap' ? (
            <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="border border-[var(--line)] rounded-[2px] bg-[var(--raised)] p-4 space-y-4">
                <div className="flex items-center justify-between border-b border-[var(--line-soft)] pb-2.5">
                  <span className="font-mono-term text-xs font-bold tracking-wider uppercase text-[var(--accent-text)]">
                    SNAP-TO-BPM TIMING CONVERTER
                  </span>
                  <span className="font-mono-term text-[11px] text-[var(--mist)]">osu!</span>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <label className="block space-y-1">
                    <span className="font-mono-term text-[10px] uppercase text-[var(--mist)]">
                      DESIRED (1/X)
                    </span>
                    <input
                      type="number"
                      min="1"
                      value={desiredSnap}
                      onChange={(e) => setDesiredSnap(e.target.value)}
                      className="w-full term-box !py-2 outline-none focus:border-[var(--accent)]"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="font-mono-term text-[10px] uppercase text-[var(--mist)]">
                      BASE SNAP
                    </span>
                    <select
                      value={baseSnap}
                      onChange={(e) => setBaseSnap(e.target.value)}
                      className="w-full term-box !py-2 outline-none focus:border-[var(--accent)]"
                    >
                      <option value="1">1/1</option>
                      <option value="2">1/2</option>
                      <option value="3">1/3</option>
                      <option value="4">1/4</option>
                      <option value="6">1/6</option>
                      <option value="8">1/8</option>
                      <option value="12">1/12</option>
                      <option value="16">1/16</option>
                    </select>
                  </label>
                  <label className="block space-y-1">
                    <span className="font-mono-term text-[10px] uppercase text-[var(--mist)]">
                      SONG BPM
                    </span>
                    <input
                      type="number"
                      min="1"
                      value={bpmInput}
                      onChange={(e) => setBpmInput(e.target.value)}
                      className="w-full term-box !py-2 outline-none focus:border-[var(--accent)]"
                    />
                  </label>
                </div>

                <div className="term-box text-center space-y-2 py-4">
                  <div className="text-[11px] uppercase tracking-widest text-[var(--mist)]">
                    EQUIVALENT STREAM / SNAP RATE
                  </div>
                  <div className="text-2xl font-bold text-[var(--gold)] tabular-nums">
                    {snapResult ? `${snapResult.equivBpm} BPM` : '— BPM'}
                  </div>
                  <div className="text-xs text-[var(--ink-2)] tabular-nums">
                    {snapResult
                      ? `${snapResult.msPerBeat} ms interval · ${snapResult.nps} notes/sec`
                      : 'Enter positive numeric values'}
                  </div>
                  <div className="pt-1">
                    <button
                      type="button"
                      disabled={!snapResult}
                      onClick={() =>
                        snapResult && copyText(`${snapResult.equivBpm} BPM`, 'snap')
                      }
                      className="btn-term !text-[11px]"
                    >
                      {copiedId === 'snap' ? (
                        <>
                          <Check className="w-3 h-3 text-[var(--jade)]" /> COPIED
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" /> COPY BPM
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="border border-[var(--line)] rounded-[2px] bg-[var(--raised)] p-4 space-y-4">
                <div className="flex items-center justify-between border-b border-[var(--line-soft)] pb-2.5">
                  <span className="font-mono-term text-xs font-bold tracking-wider uppercase text-[var(--accent-text)]">
                    OSU!MANIA 4K ACCURACY &amp; RATIO
                  </span>
                  <div className="flex items-center gap-1">
                    {(['v1', 'v2'] as const).map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setScoreVersion(v)}
                        className={`px-1.5 py-0.5 rounded-[2px] border font-mono-term text-[10px] cursor-pointer ${
                          scoreVersion === v
                            ? 'bg-[var(--accent)] text-[var(--on-accent)] border-[var(--accent)] font-bold'
                            : 'bg-[var(--sunk)] text-[var(--mist)] border-[var(--line)]'
                        }`}
                      >
                        Score{v.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { label: 'MAX', val: maniaMax, set: setManiaMax, color: 'text-[var(--accent-text)]' },
                    { label: '300', val: mania300, set: setMania300, color: 'text-[var(--gold)]' },
                    { label: '200', val: mania200, set: setMania200, color: 'text-[var(--jade)]' },
                    { label: '100', val: mania100, set: setMania100, color: 'text-[var(--ink-2)]' },
                    { label: '50', val: mania50, set: setMania50, color: 'text-[var(--mist)]' },
                    { label: 'MISS', val: maniaMiss, set: setManiaMiss, color: 'text-[var(--violet)]' },
                  ].map((f) => (
                    <label key={f.label} className="block space-y-1">
                      <span className={`font-mono-term text-[10px] font-bold ${f.color}`}>
                        {f.label}
                      </span>
                      <input
                        type="number"
                        min="0"
                        value={f.val}
                        onChange={(e) => f.set(e.target.value)}
                        className="w-full term-box !py-1.5 !px-2 outline-none focus:border-[var(--accent)]"
                      />
                    </label>
                  ))}
                </div>

                <div className="term-box text-center space-y-1.5 py-4">
                  <div className="text-[11px] uppercase tracking-widest text-[var(--mist)]">
                    ACCURACY ({scoreVersion.toUpperCase()}) // MA RATIO
                  </div>
                  <div className="text-2xl font-bold text-[var(--jade)] tabular-nums">
                    {accResult ? `${accResult.acc}%` : '—'}
                  </div>
                  <div className="text-xs text-[var(--ink-2)] tabular-nums">
                    {accResult
                      ? `MAX:300 ratio ${accResult.ratio}:1 · ${accResult.total} total notes`
                      : 'Enter judgement counts'}
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {tab === 'hash-xor' ? (
            <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="border border-[var(--line)] rounded-[2px] p-4 space-y-3">
                <div className="font-mono-term text-xs font-bold uppercase tracking-wider text-[var(--accent-text)] border-b border-[var(--line-soft)] pb-2">
                  REPEATING-KEY XOR
                </div>
                <label className="block space-y-1">
                  <span className="font-mono-term text-[11px] text-[var(--mist)]">PLAINTEXT</span>
                  <input
                    type="text"
                    value={xorPlain}
                    onChange={(e) => setXorPlain(e.target.value)}
                    className="w-full term-box !py-2 outline-none focus:border-[var(--accent)]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="font-mono-term text-[11px] text-[var(--mist)]">KEY</span>
                  <input
                    type="text"
                    value={xorKey}
                    onChange={(e) => setXorKey(e.target.value)}
                    className="w-full term-box !py-2 outline-none focus:border-[var(--accent)]"
                  />
                </label>
                <div className="term-box space-y-2 text-xs break-all">
                  <div>
                    <span className="text-[var(--mist)]">hex: </span>
                    <span className="text-[var(--gold)]">{xorOut.hex || '—'}</span>
                  </div>
                  <div>
                    <span className="text-[var(--mist)]">ascii: </span>
                    <span className="text-[var(--ink-2)]">{xorOut.ascii || '—'}</span>
                  </div>
                </div>
              </div>

              <div className="border border-[var(--line)] rounded-[2px] p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-[var(--line-soft)] pb-2">
                  <span className="font-mono-term text-xs font-bold uppercase tracking-wider text-[var(--accent-text)]">
                    WEB CRYPTO DIGEST
                  </span>
                  <Hash className="w-3.5 h-3.5 text-[var(--mist)]" />
                </div>
                <label className="block space-y-1">
                  <span className="font-mono-term text-[11px] text-[var(--mist)]">MESSAGE</span>
                  <input
                    type="text"
                    value={hashInput}
                    onChange={(e) => setHashInput(e.target.value)}
                    className="w-full term-box !py-2 outline-none focus:border-[var(--accent)]"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => void computeHashes()}
                  className="btn-accent w-full"
                >
                  $ sha256sum --compute
                </button>
                <div className="term-box space-y-2 text-xs break-all">
                  <div>
                    <span className="text-[var(--mist)]">sha256: </span>
                    <span className="text-[var(--jade)]">{sha256 || 'click compute'}</span>
                  </div>
                  <div>
                    <span className="text-[var(--mist)]">sha1: </span>
                    <span className="text-[var(--ink-2)]">{sha1 || 'click compute'}</span>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {tab === 'cli-ref' ? (
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {CLI_SNIPPETS.map((s, idx) => (
                <div
                  key={idx}
                  className="border border-[var(--line)] rounded-[2px] bg-[var(--raised)] p-3.5 flex flex-col justify-between gap-2.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-term text-[10px] tracking-wider text-[var(--accent-text)] font-bold">
                        {s.group}
                      </span>
                      <button
                        type="button"
                        onClick={() => copyText(s.cmd, `cli-${idx}`)}
                        className="btn-term !py-0.5 !px-2 !text-[10px]"
                      >
                        {copiedId === `cli-${idx}` ? (
                          <>
                            <Check className="w-3 h-3 text-[var(--jade)]" /> COPIED
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" /> COPY
                          </>
                        )}
                      </button>
                    </div>
                    <div className="font-prose text-sm font-medium text-[var(--ink)] mt-1">
                      {s.title}
                    </div>
                  </div>
                  <div className="term-box !py-2 !px-2.5 text-[11px] overflow-x-auto text-[var(--accent-text)]">
                    <span className="text-[var(--jade)] select-none">$ </span>
                    {s.cmd}
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="px-4 py-2 border-t border-[var(--line)] bg-[var(--sunk)] flex items-center justify-between font-mono-term text-xs text-[var(--mist)] shrink-0">
          <span>ACTIVE UTILITY: {activeLabel}</span>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--accent-text)] cursor-pointer bg-transparent border-0 font-mono-term text-xs font-semibold"
          >
            <span>CONTACT</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </WindowFrame>
    </div>
  );
}
