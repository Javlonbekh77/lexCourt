import type { VoiceProfile } from "../profiles";

/**
 * TTS provayder interfeysi.
 * speak() audio qaytaradi (AudioBuffer yoki HTMLAudioElement) — ijroni umumiy pleyer qiladi,
 * shunda lab harakati (AnalyserNode) hamma provayderda bir xil ishlaydi.
 * null — provayder o'zi ijro etib bo'ldi (brauzer speechSynthesis).
 */
export interface TTSProvider {
  readonly name: TTSProviderName;
  readonly label: string;
  available(): boolean;
  speak(text: string, voiceProfile: VoiceProfile): Promise<HTMLAudioElement | AudioBuffer | null>;
}

export type TTSProviderName = "gemini" | "azure" | "browser";
