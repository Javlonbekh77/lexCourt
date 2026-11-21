import { useEffect, useRef, useState } from "react";
import { getMicLevel, liveCaptionsSupported, PROFILES, PROVIDERS, speak, startRecording, type RecorderHandle, type TTSProviderName, type VoiceProfileId } from "../../features/court/voice";

const TEST = "Sud majlisi ochiq deb e’lon qilinadi.";

/** Oldindan yozilgan test fayllari (scripts/generate-voice.mjs → public/audio/telefon/test_*.m4a) */
const PRERECORDED: Partial<Record<VoiceProfileId, string>> = {
  judge: "test_judge",
  lawyer: "test_lawyer",
  clerk: "test_clerk",
  witness_m: "test_bobur",
  witness_f: "test_malika",
  narrator: "test_narrator",
};

type Source = "prerecorded" | TTSProviderName;

/** "Ovozni sinash": mikrofon va har bir TTS ovozini tekshirish. */
export function VoiceTestPanel() {
  const [source, setSource] = useState<Source>("prerecorded");
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<string>("");

  // --- mikrofon ---
  const rec = useRef<RecorderHandle | null>(null);
  const [recording, setRecording] = useState(false);
  const [level, setLevel] = useState(0);
  const [caption, setCaption] = useState("");
  const [playback, setPlayback] = useState<string | null>(null);

  useEffect(() => {
    if (!recording) return;
    let raf = 0;
    const tick = () => {
      setLevel(getMicLevel());
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [recording]);

  const toggleMic = async () => {
    if (recording) {
      const r = await rec.current?.stop();
      rec.current = null;
      setRecording(false);
      setLevel(0);
      if (r) {
        setPlayback(r.url);
        setMsg(`${(r.durationMs / 1000).toFixed(1)} s yozildi`);
      }
      return;
    }
    try {
      setCaption("");
      setPlayback(null);
      rec.current = await startRecording(setCaption);
      setRecording(true);
      setMsg("Gapiring…");
    } catch {
      setMsg("Mikrofonga ruxsat berilmadi");
    }
  };

  const test = async (p: VoiceProfileId) => {
    setBusy(p);
    setMsg("");
    try {
      if (source === "prerecorded") {
        const lineId = PRERECORDED[p];
        if (!lineId) throw new Error("yo'q");
        await speak(TEST, p, { prerecorded: { caseId: "telefon", lineId }, provider: "browser" });
      } else {
        if (!PROVIDERS[source].available()) throw new Error(`${PROVIDERS[source].label}: kalit sozlanmagan`);
        await speak(TEST, p, { provider: source });
      }
    } catch (err) {
      setMsg((err as Error).message);
    }
    setBusy(null);
  };

  const sources: { id: Source; label: string; ok: boolean }[] = [
    { id: "prerecorded", label: "VoiceLab (yozilgan)", ok: true },
    ...(Object.values(PROVIDERS).map((p) => ({ id: p.name, label: p.label, ok: p.available() })) as { id: Source; label: string; ok: boolean }[]),
  ];

  return (
    <div className="space-y-3">
      <div>
        <p className="mb-1.5 font-mono text-[10px] tracking-wider text-lime-300">MIKROFON</p>
        <div className="flex items-center gap-2">
          <button onClick={() => void toggleMic()} className={`rounded-md px-3 py-1.5 ${recording ? "bg-rose-500 text-white" : "bg-white/10 hover:bg-white/20"}`}>
            {recording ? "To'xtatish" : "Sinash"}
          </button>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
            <div className="h-full bg-lime-300 transition-[width]" style={{ width: `${Math.min(100, level * 140)}%` }} />
          </div>
        </div>
        {!liveCaptionsSupported && <p className="mt-1 text-[10px] text-stone-500">Bu brauzerda Web Speech yo'q — jonli subtitr o'chiq.</p>}
        {caption && <p className="mt-1.5 text-[11px] text-stone-300">“{caption}”</p>}
        {playback && <audio src={playback} controls className="mt-1.5 h-7 w-full" />}
      </div>

      <div>
        <p className="mb-1.5 font-mono text-[10px] tracking-wider text-lime-300">TTS OVOZLARI</p>
        <select
          value={source}
          onChange={(e) => setSource(e.target.value as Source)}
          className="mb-1.5 w-full rounded-md bg-white/10 px-2 py-1.5 text-xs outline-none"
        >
          {sources.map((s) => (
            <option key={s.id} value={s.id} disabled={!s.ok} className="bg-stone-900">
              {s.label}
              {s.ok ? "" : " — kalit yo'q"}
            </option>
          ))}
        </select>
        <div className="grid grid-cols-2 gap-1.5">
          {(Object.keys(PROFILES) as VoiceProfileId[]).map((p) => (
            <button key={p} disabled={!!busy} onClick={() => void test(p)} className="rounded-md bg-white/10 px-1 py-1.5 hover:bg-white/20 disabled:opacity-40">
              {busy === p ? "…" : PROFILES[p].label}
            </button>
          ))}
        </div>
      </div>
      {msg && <p className="text-[11px] text-stone-400">{msg}</p>}
    </div>
  );
}
