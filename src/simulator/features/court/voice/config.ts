import type { TTSProviderName } from "./providers/types";

/**
 * Qaysi TTS provayder birinchi. VITE_TTS_PROVIDER = gemini | azure | browser.
 * Xato bo'lsa, ro'yxatdagi keyingisiga avtomatik o'tiladi.
 */
const preferred = ((import.meta.env.VITE_TTS_PROVIDER as string | undefined) || "gemini") as TTSProviderName;

export const PROVIDER_ORDER: TTSProviderName[] = [
  preferred,
  ...(["azure", "gemini", "browser"] as TTSProviderName[]).filter((p) => p !== preferred),
];

/** Speech-to-text tili (Web Speech API) */
export const STT_LANG = "uz-UZ";
