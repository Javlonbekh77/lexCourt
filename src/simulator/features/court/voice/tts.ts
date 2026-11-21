import { playBuffer, playElement, stopPlayback } from "./audio";
import { PROVIDER_ORDER } from "./config";
import { PROFILES, type VoiceProfileId } from "./profiles";
import { AzureTTSProvider } from "./providers/azure";
import { BrowserTTSProvider, cancelBrowserSpeech } from "./providers/browser";
import { GeminiTTSProvider } from "./providers/gemini";
import { loadPrerecorded } from "./providers/prerecorded";
import type { TTSProvider, TTSProviderName } from "./providers/types";

export const PROVIDERS: Record<TTSProviderName, TTSProvider> = {
  gemini: new GeminiTTSProvider(),
  azure: new AzureTTSProvider(),
  browser: new BrowserTTSProvider(),
};

/** Xato bergan provayderlar sessiya davomida chetlab o'tiladi (ovoz bir xil qolishi uchun). */
const broken = new Set<TTSProviderName>();
let failures: Partial<Record<TTSProviderName, number>> = {};

function chain(force?: TTSProviderName): TTSProvider[] {
  const order = force ? [force] : PROVIDER_ORDER;
  return order.map((n) => PROVIDERS[n]).filter((p) => p.available() && (force || !broken.has(p.name)));
}

/** Matnni gaplarga bo'lish (birinchi gapni darhol ijro etish uchun). */
export function splitSentences(text: string): string[] {
  const parts = text.match(/[^.!?…]+[.!?…]+["»”]?|[^.!?…]+$/g) ?? [text];
  // juda qisqa bo'laklarni oldingisiga qo'shamiz
  const out: string[] = [];
  for (const raw of parts) {
    const s = raw.trim();
    if (!s) continue;
    if (out.length && s.length < 18) out[out.length - 1] += " " + s;
    else out.push(s);
  }
  return out.length ? out : [text];
}

let token = 0;

/** Joriy nutqni to'xtatish (o'tkazib yuborish). */
export function stopSpeaking(): void {
  token++;
  stopPlayback();
  cancelBrowserSpeech();
}

async function play(audio: HTMLAudioElement | AudioBuffer | null) {
  if (!audio) return; // brauzer provayderi o'zi ijro etdi
  if (audio instanceof AudioBuffer) await playBuffer(audio);
  else await playElement(audio);
}

async function synthWithFallback(text: string, profile: VoiceProfileId, providers: TTSProvider[]) {
  let lastErr: unknown;
  for (const p of providers) {
    try {
      const audio = await p.speak(text, PROFILES[profile]);
      failures[p.name] = 0;
      return { audio, provider: p };
    } catch (err) {
      lastErr = err;
      failures[p.name] = (failures[p.name] ?? 0) + 1;
      if ((failures[p.name] ?? 0) >= 2 || String(err).includes("429")) broken.add(p.name);
      console.warn(`[tts] ${p.name} xato, keyingisiga o'tilmoqda`, err);
    }
  }
  throw lastErr ?? new Error("TTS provayder yo'q");
}

export interface SpeakOptions {
  /** Oldindan yozilgan gap: public/audio/<caseId>/<lineId>.m4a */
  prerecorded?: { caseId: string; lineId: string };
  /** Faqat shu provayder (ovoz sinovi uchun) */
  provider?: TTSProviderName;
}

/**
 * Matnni o'qiydi. Tartib: oldindan yozilgan fayl → konfiguratsiyadagi provayderlar → brauzer.
 * Kechikishni kamaytirish uchun: matn gaplarga bo'linadi, birinchi gap darhol ijro etiladi,
 * qolganlari fonda sintez qilinib navbatga qo'yiladi.
 */
export async function speak(text: string, profile: VoiceProfileId, opts: SpeakOptions = {}): Promise<void> {
  stopSpeaking();
  const my = ++token;

  if (opts.prerecorded) {
    const buf = await loadPrerecorded(opts.prerecorded.caseId, opts.prerecorded.lineId);
    if (my !== token) return;
    if (buf) return playBuffer(buf);
  }

  const providers = chain(opts.provider);
  if (!providers.length) return;

  // Brauzer ovozi butun matnni o'zi oqim bilan o'qiydi
  if (providers[0].name === "browser") {
    await providers[0].speak(text, PROFILES[profile]);
    return;
  }

  const sentences = splitSentences(text);
  let next = synthWithFallback(sentences[0], profile, providers);
  for (let i = 0; i < sentences.length; i++) {
    let item: Awaited<typeof next>;
    try {
      item = await next;
    } catch {
      // hamma bulutli provayderlar ishlamadi — qolgan matnni brauzer o'qiydi
      if (my === token) await PROVIDERS.browser.speak(sentences.slice(i).join(" "), PROFILES[profile]);
      return;
    }
    if (my !== token) return;
    if (i + 1 < sentences.length) next = synthWithFallback(sentences[i + 1], profile, [item.provider, ...providers.filter((p) => p !== item.provider)]);
    await play(item.audio);
    if (my !== token) return;
  }
}
