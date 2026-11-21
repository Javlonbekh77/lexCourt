import type { AudioInput } from "../../../lib/gemini";
import { audioCtx, setInputAnalyser } from "./audio";
import { startLiveCaptions } from "./speechRecognition";

export interface Recording {
  blob: Blob;
  url: string;
  durationMs: number;
  audio: AudioInput;
  /** Web Speech jonli matni (zaxira) */
  liveTranscript: string;
}

export interface RecorderHandle {
  stop: () => Promise<Recording>;
  cancel: () => void;
}

function pickMime(): string {
  const options = ["audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus", "audio/mp4"];
  return options.find((m) => MediaRecorder.isTypeSupported(m)) ?? "";
}

async function blobToBase64(blob: Blob): Promise<string> {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

/**
 * Mikrofon yozuvi: MediaRecorder (audio/webm, to'liq audio) + Web Speech (uz-UZ, jonli subtitr).
 */
export async function startRecording(onCaption?: (text: string) => void): Promise<RecorderHandle> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  const mime = pickMime();
  const rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
  const chunks: Blob[] = [];
  const started = performance.now();

  const ac = audioCtx();
  const src = ac.createMediaStreamSource(stream);
  const an = ac.createAnalyser();
  an.fftSize = 512;
  src.connect(an);
  setInputAnalyser(an);

  const captions = startLiveCaptions((t) => onCaption?.(t));

  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  rec.start(250);

  const cleanup = () => {
    captions?.stop();
    stream.getTracks().forEach((t) => t.stop());
    src.disconnect();
    setInputAnalyser(null);
  };

  return {
    cancel: () => {
      if (rec.state !== "inactive") rec.stop();
      cleanup();
    },
    stop: () =>
      new Promise<Recording>((resolve) => {
        rec.onstop = async () => {
          const liveTranscript = captions?.text() ?? "";
          cleanup();
          const type = (rec.mimeType || "audio/webm").split(";")[0];
          const blob = new Blob(chunks, { type });
          resolve({
            blob,
            url: URL.createObjectURL(blob),
            durationMs: performance.now() - started,
            audio: { base64: await blobToBase64(blob), mimeType: type },
            liveTranscript,
          });
        };
        rec.stop();
      }),
  };
}
