// Multi-track shuffled BGM engine using Web Audio API AnalyserNode for live frequency bars.
// Uses Fisher-Yates shuffle so every track plays once per cycle with zero back-to-back repeats.

export interface BgmTrack {
  id: string;
  src: string;
  title: string;
  defaultDuration: number;
}

export const BGM_PLAYLIST: BgmTrack[] = [
  {
    id: 'be-alone',
    src: '/bgm/bigdog-oof-be-alone.mp3',
    title: 'BigDog Oof - Be alone.mp3',
    defaultDuration: 178,
  },
  {
    id: 'ivaltek',
    src: '/bgm/dj-sharpnel-ivaltek.mp3',
    title: 'DJ SHARPNEL - IVALTEK.mp3',
    defaultDuration: 378,
  },
  {
    id: 'yoake-no-uta',
    src: '/bgm/m2u-yoake-no-uta.mp3',
    title: 'M2U - Yoake no Uta (feat. DAZBEE).mp3',
    defaultDuration: 196,
  },
  {
    id: 'cineraria',
    src: '/bgm/umeboshi-chazuke-cineraria.mp3',
    title: 'Umeboshi Chazuke - Cineraria.mp3',
    defaultDuration: 119,
  },
  {
    id: 'dandelions',
    src: '/bgm/ruth-b-dandelions-sped-up.mp3',
    title: 'Ruth B. - Dandelions (Sped Up & Cut Ver.).mp3',
    defaultDuration: 87,
  },
  {
    id: 'queenslands-clarity',
    src: '/bgm/queenslands-clarity-arctic-moon-mashup.mp3',
    title: "Dimension & Arctic Moon & Zedd - Queensland's Clarity.mp3",
    defaultDuration: 333,
  },
  {
    id: 'flower-flag',
    src: '/bgm/felt-flower-flag.mp3',
    title: 'FELT - Flower Flag.mp3',
    defaultDuration: 269,
  },
  {
    id: 'sky-gate',
    src: '/bgm/felt-sky-gate.mp3',
    title: 'FELT - Sky Gate.mp3',
    defaultDuration: 295,
  },
  {
    id: 'lost-one-id',
    src: '/bgm/rachie-lost-one-no-goukoku-id.mp3',
    title: 'rachie - Lost One no Goukoku (ID Cover).mp3',
    defaultDuration: 215,
  },
  {
    id: 'i-cant-wait-gumi',
    src: '/bgm/d0tc0mmie-i-cant-wait-gumi.mp3',
    title: "d0tc0mmie - I Can't Wait feat. GUMI.mp3",
    defaultDuration: 97,
  },
];

const FILE_GAIN = 0.38;
const LAST_TRACK_STORAGE_KEY = 'lovterrsh-last-bgm-idx';

function randomInt(maxExclusive: number): number {
  if (maxExclusive <= 1) return 0;
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return buf[0] % maxExclusive;
  }
  return Math.floor(Math.random() * maxExclusive);
}

function readLastInitialTrack(): number | undefined {
  try {
    const raw = window.localStorage.getItem(LAST_TRACK_STORAGE_KEY);
    if (raw === null) return undefined;
    const parsed = Number.parseInt(raw, 10);
    if (Number.isInteger(parsed) && parsed >= 0 && parsed < BGM_PLAYLIST.length) {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return undefined;
}

function saveLastInitialTrack(idx: number): void {
  try {
    window.localStorage.setItem(LAST_TRACK_STORAGE_KEY, String(idx));
  } catch {
    // ignore storage errors
  }
}

function buildShuffleQueue(length: number, avoidFirst?: number): number[] {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (avoidFirst !== undefined && arr.length > 1 && arr[0] === avoidFirst) {
    const swapIdx = 1 + randomInt(arr.length - 1);
    [arr[0], arr[swapIdx]] = [arr[swapIdx], arr[0]];
  }
  return arr;
}

export interface BgmSnapshot {
  playing: boolean;
  muted: boolean;
  trackIndex: number;
  trackCount: number;
  track: BgmTrack;
}

type Listener = (snap: BgmSnapshot) => void;

export class TerminalBgmEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private freqBuf: Uint8Array<ArrayBuffer> | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private mediaSrc: MediaElementAudioSourceNode | null = null;
  private queue: number[];
  private queuePos = 0;
  private playing = false;
  private muted = false;
  private pendingSeekRatio: number | null = null;
  private listeners = new Set<Listener>();

  constructor() {
    const prevFirst = readLastInitialTrack();
    this.queue = buildShuffleQueue(BGM_PLAYLIST.length, prevFirst);
    saveLastInitialTrack(this.queue[0] ?? 0);
  }

  private get trackIndex(): number {
    return this.queue[this.queuePos] ?? 0;
  }

  public get currentTrack(): BgmTrack {
    return BGM_PLAYLIST[this.trackIndex] ?? BGM_PLAYLIST[0];
  }

  public get trackTitle(): string {
    return this.currentTrack.title;
  }

  public getSnapshot(): BgmSnapshot {
    return {
      playing: this.playing,
      muted: this.muted,
      trackIndex: this.trackIndex,
      trackCount: BGM_PLAYLIST.length,
      track: this.currentTrack,
    };
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(): void {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }

  private ensureAudio(): void {
    if (this.ctx && this.audioEl) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new AudioCtx();

    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : FILE_GAIN;

    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 1024;
    this.analyser.minDecibels = -86;
    this.analyser.maxDecibels = -18;
    this.analyser.smoothingTimeConstant = 0.78;
    this.freqBuf = new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));

    this.master.connect(this.ctx.destination);

    this.audioEl = new Audio(this.currentTrack.src);
    this.audioEl.preload = 'auto';
    this.audioEl.addEventListener('loadedmetadata', () => {
      if (this.pendingSeekRatio !== null && this.audioEl) {
        const dur = this.audioEl.duration;
        if (Number.isFinite(dur) && dur > 0) {
          this.audioEl.currentTime = this.pendingSeekRatio * dur;
        }
        this.pendingSeekRatio = null;
      }
    });
    this.audioEl.addEventListener('ended', () => {
      this.nextTrack(true);
    });

    // Tap analyser pre-fader so FILE_GAIN attenuation does not compress FFT dynamic range
    this.mediaSrc = this.ctx.createMediaElementSource(this.audioEl);
    this.mediaSrc.connect(this.master);
    this.mediaSrc.connect(this.analyser);
  }

  private playCurrentElement(): void {
    if (!this.ctx || !this.audioEl) return;
    const el = this.audioEl;
    const playNow = () => {
      if (!this.playing) return;
      void el.play().catch(() => {
        this.playing = false;
        this.emit();
      });
    };
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().then(playNow);
    } else {
      playNow();
    }
  }

  private loadCurrentTrack(shouldPlay: boolean): void {
    saveLastInitialTrack(this.trackIndex);
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.src = this.currentTrack.src;
      this.audioEl.currentTime = 0;
      this.audioEl.load();
    } else if (shouldPlay) {
      this.ensureAudio();
    }

    this.playing = shouldPlay;
    this.emit();

    if (shouldPlay) {
      this.ensureAudio();
      this.playCurrentElement();
    }
  }

  public start(): void {
    this.ensureAudio();
    if (this.playing) return;
    this.playing = true;
    this.emit();
    this.playCurrentElement();
  }

  public stop(): void {
    this.playing = false;
    if (this.audioEl) {
      this.audioEl.pause();
    }
    this.emit();
  }

  public togglePlay(): boolean {
    if (this.playing) {
      this.stop();
    } else {
      this.start();
    }
    return this.playing;
  }

  public nextTrack(autoPlay = true): void {
    if (this.queuePos + 1 < this.queue.length) {
      this.queuePos += 1;
    } else {
      const lastPlayed = this.trackIndex;
      this.queue = buildShuffleQueue(BGM_PLAYLIST.length, lastPlayed);
      this.queuePos = 0;
    }
    this.loadCurrentTrack(autoPlay);
  }

  public prevTrack(autoPlay = true): void {
    if (this.queuePos > 0) {
      this.queuePos -= 1;
    } else {
      this.queuePos = this.queue.length - 1;
    }
    this.loadCurrentTrack(autoPlay);
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : FILE_GAIN, this.ctx.currentTime, 0.04);
    }
    this.emit();
    return this.muted;
  }

  public getElapsed(): { current: number; total: number } {
    const fallbackTotal = this.currentTrack.defaultDuration;
    if (this.audioEl) {
      const total =
        Number.isFinite(this.audioEl.duration) && this.audioEl.duration > 0
          ? this.audioEl.duration
          : fallbackTotal;
      return { current: this.audioEl.currentTime || 0, total };
    }
    return { current: 0, total: fallbackTotal };
  }

  public getProgress(): number {
    const { current, total } = this.getElapsed();
    if (!total || total <= 0) return 0;
    return Math.min(1, Math.max(0, current / total));
  }

  public seekToRatio(ratio: number): void {
    const clamped = Math.min(1, Math.max(0, ratio));
    this.ensureAudio();
    if (!this.audioEl) return;
    if (this.audioEl.readyState >= 1 && Number.isFinite(this.audioEl.duration) && this.audioEl.duration > 0) {
      this.audioEl.currentTime = clamped * this.audioEl.duration;
      this.pendingSeekRatio = null;
    } else {
      this.pendingSeekRatio = clamped;
    }
    if (!this.playing) {
      this.start();
    }
  }

  public getFrequencyBins(count = 28): number[] {
    if (!this.analyser || !this.ctx || !this.playing || this.muted) {
      return new Array(count).fill(0);
    }
    if (!this.freqBuf || this.freqBuf.length !== this.analyser.frequencyBinCount) {
      this.freqBuf = new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));
    }
    this.analyser.getByteFrequencyData(this.freqBuf);

    const data = this.freqBuf;
    const binCount = data.length;
    const nyquist = this.ctx.sampleRate / 2;
    const minFreq = 58;
    const maxFreq = Math.min(7200, nyquist * 0.6);
    const ratio = maxFreq / minFreq;

    const rawBands = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const t0 = i / count;
      const t1 = (i + 1) / count;
      const f0 = minFreq * Math.pow(ratio, t0);
      const f1 = minFreq * Math.pow(ratio, t1);

      const pos0 = Math.max(1, Math.min(binCount - 1, (f0 / nyquist) * binCount));
      const pos1 = Math.max(pos0, Math.min(binCount - 1, (f1 / nyquist) * binCount));

      let energy = 0;
      if (pos1 - pos0 < 1.15) {
        const center = (pos0 + pos1) * 0.5;
        const idx = Math.min(binCount - 2, Math.floor(center));
        const frac = center - idx;
        energy = (data[idx] * (1 - frac) + data[idx + 1] * frac) / 255;
      } else {
        const lo = Math.floor(pos0);
        const hi = Math.min(binCount - 1, Math.ceil(pos1));
        let sum = 0;
        let peak = 0;
        for (let b = lo; b <= hi; b++) {
          const v = data[b] / 255;
          sum += v;
          if (v > peak) peak = v;
        }
        const avg = sum / (hi - lo + 1);
        energy = peak * 0.55 + avg * 0.45;
      }

      // Balanced across left, mid, and right without letting sub-bass dominate
      const t = i / Math.max(1, count - 1);
      const firstBarSoften = i === 0 ? 0.74 : i === 1 ? 0.84 : i === 2 ? 0.93 : 1;
      const contour = 0.84 + 0.54 * Math.pow(t, 0.95);
      const shaped = Math.max(0, energy * firstBarSoften * contour - 0.05) / 0.95;
      rawBands[i] = Math.min(1, shaped);
    }

    // Light neighbor blend for cohesive wave contour with full vertical contrast
    const out: number[] = new Array(count);
    for (let i = 0; i < count; i++) {
      const prev = rawBands[Math.max(0, i - 1)];
      const curr = rawBands[i];
      const next = rawBands[Math.min(count - 1, i + 1)];
      const blended = prev * 0.14 + curr * 0.72 + next * 0.14;
      out[i] = Math.min(1, Math.max(0, Math.pow(blended, 1.35)));
    }
    return out;
  }
}

export const bgmEngine = new TerminalBgmEngine();

export function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}
