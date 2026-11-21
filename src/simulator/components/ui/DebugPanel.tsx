import { useState } from "react";
import { CAMERA_LABEL } from "../../data/cameras";
import { getCase } from "../../data/cases";
import { useCourtStore } from "../../store/useCourtStore";
import type { CameraKey, PostureKey } from "../../types";
import { VoiceTestPanel } from "./VoiceTestPanel";

const ALL: PostureKey[] = ["clerk", "plaintiff", "defendant", "audience"];
const KEYS: CameraKey[] = ["wide", "entrance", "judge", "clerk", "witness", "plaintiff", "defendant"];

type Tab = "scene" | "voice";

/** Debug paneli: sahna (kamera, poza) va "Ovozni sinash". */
export function DebugPanel() {
  const debug = useCourtStore((s) => s.debug);
  const active = useCourtStore((s) => s.activeSpeaker);
  const setActiveSpeaker = useCourtStore((s) => s.setActiveSpeaker);
  const toggle = useCourtStore((s) => s.toggleDebug);
  const setPosture = useCourtStore((s) => s.setPosture);
  const startJudgeEntrance = useCourtStore((s) => s.startJudgeEntrance);
  const callWitness = useCourtStore((s) => s.callWitness);
  const unlockAll = useCourtStore((s) => s.unlockAll);
  const witnessId = useCourtStore((s) => s.witnessId);
  const caseId = useCourtStore((s) => s.caseId);
  const [tab, setTab] = useState<Tab>("voice");

  if (!debug)
    return (
      <button onClick={toggle} className="absolute right-4 bottom-4 z-50 rounded-md bg-black/50 px-2 py-1 text-[10px] text-stone-400 hover:text-stone-200">
        Ovozni sinash · debug
      </button>
    );

  const btn = "rounded-md bg-white/10 px-1 py-1.5 hover:bg-white/20";

  return (
    <div className="absolute right-4 bottom-4 z-50 w-[250px] rounded-xl border border-white/10 bg-black/80 p-3 text-xs text-stone-300">
      <div className="mb-3 flex items-center gap-1">
        {(
          [
            ["voice", "Ovozni sinash"],
            ["scene", "Sahna"],
          ] as const
        ).map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} className={`rounded-md px-2 py-1 ${tab === id ? "bg-lime-300 text-black" : "text-stone-400 hover:text-white"}`}>
            {label}
          </button>
        ))}
        <button onClick={toggle} className="ml-auto text-stone-500 hover:text-white" aria-label="Yopish">
          ✕
        </button>
      </div>

      {tab === "voice" ? (
        <VoiceTestPanel />
      ) : (
        <div className="space-y-3">
          <div>
            <p className="mb-1.5 font-mono text-[10px] tracking-wider text-lime-300">KAMERA</p>
            <div className="grid grid-cols-2 gap-1.5">
              {KEYS.map((k) => (
                <button key={k} onClick={() => setActiveSpeaker(k)} className={`rounded-md px-2 py-1.5 transition ${active === k ? "bg-lime-300 text-black" : "bg-white/10 hover:bg-white/20"}`}>
                  {CAMERA_LABEL[k]}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-1.5 font-mono text-[10px] tracking-wider text-lime-300">POZA</p>
            <div className="grid grid-cols-2 gap-1.5">
              <button onClick={() => setPosture(ALL, "stand")} className={btn}>
                Hamma turadi
              </button>
              <button onClick={() => setPosture(ALL, "sit")} className={btn}>
                Hamma o'tiradi
              </button>
              <button onClick={startJudgeEntrance} className={btn}>
                Sudya kiradi
              </button>
              <button onClick={() => callWitness(witnessId ? null : (getCase(caseId ?? "telefon")?.witnesses?.[0]?.id ?? null))} className={btn}>
                {witnessId ? "Guvoh ketadi" : "Guvoh keladi"}
              </button>
              <button onClick={unlockAll} className={`col-span-2 ${btn}`}>
                Barcha ishlarni ochish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
