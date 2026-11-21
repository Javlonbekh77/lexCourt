import { hasGeminiKey, synthesizeSpeech } from "../../../../lib/gemini";
import { pcmToBuffer } from "../audio";
import type { VoiceProfile } from "../profiles";
import type { TTSProvider } from "./types";

/** Gemini TTS (standart): o'zbekcha matn, profilga mos ovoz va uslub. */
export class GeminiTTSProvider implements TTSProvider {
  readonly name = "gemini" as const;
  readonly label = "Gemini TTS";
  available() {
    return hasGeminiKey();
  }
  async speak(text: string, p: VoiceProfile) {
    const b64 = await synthesizeSpeech(text, p.gemini.voice, p.gemini.style);
    return pcmToBuffer(b64);
  }
}
