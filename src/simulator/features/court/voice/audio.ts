/**
 * Umumiy Web Audio qatlami: ijro, analizatorlar (lab harakati uchun) va to'xtatish.
 */

let ctx: AudioContext | null = null;
export function audioCtx(): AudioContext {
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

let outputAnalyser: AnalyserNode | null = null;
let inputAnalyser: AnalyserNode | null = null;
/** Brauzer TTS'da haqiqiy audio oqimi yo'q — og'izni taqlid qilamiz */
let fakeSpeech = false;
const buf = new Uint8Array(256);

function rms(a: AnalyserNode | null): number {
  if (!a) return 0;
  a.getByteTimeDomainData(buf);
  let sum = 0;
  for (let i = 0; i < buf.length; i++) {
    const v = (buf[i] - 128) / 128;
    sum += v * v;
  }
  return Math.min(1, Math.sqrt(sum / buf.length) * 4);
}

/** 0..1 — gapirayotgan avatar og'zining ochilishi (AnalyserNode asosida, istalgan til uchun). */
export function getSpeechLevel(time: number): number {
  if (outputAnalyser) return rms(outputAnalyser);
  if (inputAnalyser) return rms(inputAnalyser);
  if (fakeSpeech) {
    const n = Math.sin(time * 17) * 0.5 + Math.sin(time * 9.3) * 0.3 + Math.sin(time * 23.7) * 0.2;
    return Math.max(0, 0.35 + n * 0.5);
  }
  return 0;
}

export const getMicLevel = (): number => rms(inputAnalyser);
export const setInputAnalyser = (a: AnalyserNode | null) => (inputAnalyser = a);
export const setFakeSpeech = (on: boolean) => (fakeSpeech = on);

/* ------------------------------------------------------------------ */

let current: { stop: () => void } | null = null;

/** Joriy ijroni darhol to'xtatadi (o'tkazib yuborish). */
export function stopPlayback(): void {
  current?.stop();
  current = null;
}

/** AudioBuffer'ni analizator orqali ijro etadi; tugaganda (yoki to'xtatilganda) resolve bo'ladi. */
export function playBuffer(buffer: AudioBuffer): Promise<void> {
  const ac = audioCtx();
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const an = ac.createAnalyser();
  an.fftSize = 512;
  src.connect(an).connect(ac.destination);
  outputAnalyser = an;

  return new Promise<void>((resolve) => {
    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      if (outputAnalyser === an) outputAnalyser = null;
      resolve();
    };
    src.onended = done;
    current = {
      stop: () => {
        src.onended = null;
        try {
          src.stop();
        } catch {
          /* allaqachon to'xtagan */
        }
        done();
      },
    };
    src.start();
  });
}

/** HTMLAudioElement'ni ham analizator orqali o'tkazib ijro etadi. */
export function playElement(el: HTMLAudioElement): Promise<void> {
  const ac = audioCtx();
  const src = ac.createMediaElementSource(el);
  const an = ac.createAnalyser();
  an.fftSize = 512;
  src.connect(an).connect(ac.destination);
  outputAnalyser = an;
  return new Promise<void>((resolve) => {
    const done = () => {
      if (outputAnalyser === an) outputAnalyser = null;
      resolve();
    };
    el.onended = done;
    el.onerror = done;
    current = {
      stop: () => {
        el.pause();
        done();
      },
    };
    void el.play().catch(done);
  });
}

/** 24kHz 16-bit mono PCM (base64) → AudioBuffer */
export function pcmToBuffer(b64: string, sampleRate = 24000): AudioBuffer {
  const bin = atob(b64);
  const n = bin.length >> 1;
  const buffer = audioCtx().createBuffer(1, n, sampleRate);
  const ch = buffer.getChannelData(0);
  for (let i = 0; i < n; i++) {
    const v = (bin.charCodeAt(i * 2) | (bin.charCodeAt(i * 2 + 1) << 8)) << 16 >> 16;
    ch[i] = v / 32768;
  }
  return buffer;
}

export function unlockAudio(): void {
  audioCtx();
  window.speechSynthesis?.getVoices();
}
