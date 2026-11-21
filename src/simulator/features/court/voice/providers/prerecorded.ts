import { audioCtx } from "../audio";

/**
 * Oldindan yozilgan gaplar (VoiceLab bilan scripts/generate-voice.mjs orqali yaratilgan).
 * public/audio/<caseId>/<lineId>.m4a
 */
const cache = new Map<string, Promise<AudioBuffer | null>>();

export function prerecordedUrl(caseId: string, lineId: string): string {
  return `/audio/${caseId}/${lineId}.m4a`;
}

export function loadPrerecorded(caseId: string, lineId: string): Promise<AudioBuffer | null> {
  const url = prerecordedUrl(caseId, lineId);
  let p = cache.get(url);
  if (!p) {
    p = fetch(url)
      .then(async (r) => {
        const type = r.headers.get("content-type") ?? "";
        if (!r.ok || type.includes("text/html")) {
          // Fallback to .mp3 if .m4a was not found
          const mp3Res = await fetch(`/audio/${caseId}/${lineId}.mp3`);
          const mp3Type = mp3Res.headers.get("content-type") ?? "";
          if (!mp3Res.ok || mp3Type.includes("text/html")) return null;
          return audioCtx().decodeAudioData(await mp3Res.arrayBuffer());
        }
        return audioCtx().decodeAudioData(await r.arrayBuffer());
      })
      .catch(() => null);
    cache.set(url, p);
  }
  return p;
}

/** Bir nechta gapni oldindan yuklab qo'yish (keyingi navbat kutmasdan o'ynashi uchun). */
export function preloadPrerecorded(caseId: string, lineIds: string[]): void {
  lineIds.forEach((id) => void loadPrerecorded(caseId, id));
}
