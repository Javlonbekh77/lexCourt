import { STT_LANG } from "./config";

/* Web Speech API turlari (brauzerlarda prefiks bilan) */
interface SRAlternative {
  transcript: string;
}
interface SRResult {
  isFinal: boolean;
  0: SRAlternative;
}
interface SREvent {
  resultIndex: number;
  results: ArrayLike<SRResult>;
}
interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: SREvent) => void) | null;
  onerror: ((e: unknown) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

type Ctor = new () => SpeechRecognitionLike;
const SR: Ctor | undefined =
  (window as unknown as { SpeechRecognition?: Ctor }).SpeechRecognition ??
  (window as unknown as { webkitSpeechRecognition?: Ctor }).webkitSpeechRecognition;

export const liveCaptionsSupported = Boolean(SR);

export interface LiveCaptions {
  /** Hozircha aniqlangan matn (yakuniy + oraliq) */
  text(): string;
  stop(): void;
}

/**
 * Jonli subtitrlar (faqat ko'rsatish uchun). Rasmiy matn — Gemini transkripsiyasi;
 * Gemini ishlamasa, shu matn zaxira sifatida ishlatiladi.
 */
export function startLiveCaptions(onText: (t: string) => void): LiveCaptions | null {
  if (!SR) return null;
  const rec = new SR();
  rec.lang = STT_LANG;
  rec.continuous = true;
  rec.interimResults = true;
  let finalText = "";
  let interim = "";
  let stopped = false;

  rec.onresult = (e) => {
    interim = "";
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const r = e.results[i];
      if (r.isFinal) finalText += r[0].transcript + " ";
      else interim += r[0].transcript;
    }
    onText((finalText + interim).trim());
  };
  rec.onerror = () => {};
  // Chrome ba'zan o'zi to'xtaydi — yozuv davom etayotgan bo'lsa qayta boshlaymiz
  rec.onend = () => {
    if (!stopped) {
      try {
        rec.start();
      } catch {
        /* */
      }
    }
  };
  try {
    rec.start();
  } catch {
    return null;
  }
  return {
    text: () => (finalText + interim).trim(),
    stop: () => {
      stopped = true;
      try {
        rec.stop();
      } catch {
        /* */
      }
    },
  };
}
