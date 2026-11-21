import { setFakeSpeech } from "../audio";
import type { VoiceProfile } from "../profiles";
import type { TTSProvider } from "./types";

function pickVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis?.getVoices() ?? [];
  for (const lang of ["uz", "tr", "kk", "ru"]) {
    const v = voices.find((x) => x.lang.toLowerCase().startsWith(lang));
    if (v) return v;
  }
  return undefined;
}

const estimateMs = (text: string, rate: number) => Math.max(1500, (text.split(/\s+/).length / (2.6 * rate)) * 1000);

let cancelCurrent: (() => void) | null = null;
export const cancelBrowserSpeech = () => cancelCurrent?.();

/** Oxirgi zaxira: brauzerning speechSynthesis. O'zi ijro etadi va null qaytaradi. */
export class BrowserTTSProvider implements TTSProvider {
  readonly name = "browser" as const;
  readonly label = "Brauzer ovozi";
  available() {
    return true;
  }
  speak(text: string, p: VoiceProfile): Promise<null> {
    return new Promise((resolve) => {
      setFakeSpeech(true);
      const finish = () => {
        setFakeSpeech(false);
        clearTimeout(timer);
        cancelCurrent = null;
        resolve(null);
      };
      const timer = setTimeout(finish, estimateMs(text, p.browser.rate) + 4000);
      cancelCurrent = () => {
        window.speechSynthesis?.cancel();
        finish();
      };
      const synth = window.speechSynthesis;
      const voice = pickVoice();
      if (!synth || !voice) {
        clearTimeout(timer);
        setTimeout(finish, estimateMs(text, p.browser.rate));
        return;
      }
      const u = new SpeechSynthesisUtterance(text);
      u.voice = voice;
      u.lang = voice.lang;
      u.rate = p.browser.rate;
      u.pitch = p.browser.pitch;
      u.onend = finish;
      u.onerror = finish;
      synth.cancel();
      synth.speak(u);
    });
  }
}
