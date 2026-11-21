import { useCallback, useEffect, useRef, useState } from "react";
import { getMicLevel, startRecording, type Recording, type RecorderHandle } from "../../features/court/voice";
import { useCourtStore } from "../../store/useCourtStore";

/** Mikrofon yozuvini boshqaruvchi hook: holat, taymer va ovoz darajasi. */
export function useRecorder() {
  const handle = useRef<RecorderHandle | null>(null);
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [level, setLevel] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!recording) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = () => {
      setElapsed((performance.now() - t0) / 1000);
      setLevel(getMicLevel());
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [recording]);

  useEffect(() => () => handle.current?.cancel(), []);

  const start = useCallback(async () => {
    setError(null);
    try {
      handle.current = await startRecording((t) => useCourtStore.getState().setLiveCaption(t));
      setRecording(true);
    } catch {
      setError("Mikrofonga ruxsat berilmadi.");
    }
  }, []);

  const stop = useCallback(async (): Promise<Recording | null> => {
    const h = handle.current;
    handle.current = null;
    setRecording(false);
    setLevel(0);
    return h ? h.stop() : null;
  }, []);

  return { recording, elapsed, level, error, start, stop };
}
