import { audioCtx } from "../audio";
import type { VoiceProfile } from "../profiles";
import type { TTSProvider } from "./types";

const KEY = import.meta.env.VITE_AZURE_SPEECH_KEY as string | undefined;
const REGION = (import.meta.env.VITE_AZURE_SPEECH_REGION as string | undefined) || "eastus";

const esc = (s: string) => s.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]!);

/**
 * Azure Speech (ixtiyoriy, VITE_AZURE_SPEECH_KEY bo'lsa): uz-UZ-SardorNeural / uz-UZ-MadinaNeural.
 * REST orqali ishlaydi; viseme hodisalari Speech SDK talab qiladi, shuning uchun lab harakati
 * hozircha AnalyserNode orqali (boshqa provayderlar kabi).
 */
export class AzureTTSProvider implements TTSProvider {
  readonly name = "azure" as const;
  readonly label = "Azure Speech";
  available() {
    return Boolean(KEY);
  }
  async speak(text: string, p: VoiceProfile) {
    const ssml = `<speak version="1.0" xml:lang="uz-UZ"><voice name="${p.azure.voice}"><prosody rate="${p.azure.rate}" pitch="${p.azure.pitch}">${esc(text)}</prosody></voice></speak>`;
    const res = await fetch(`https://${REGION}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": KEY!,
        "Content-Type": "application/ssml+xml",
        "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3",
      },
      body: ssml,
    });
    if (!res.ok) throw new Error(`Azure TTS ${res.status}`);
    return audioCtx().decodeAudioData(await res.arrayBuffer());
  }
}
