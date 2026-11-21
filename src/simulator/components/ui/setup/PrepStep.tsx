import { useEffect, useState } from "react";
import { PREP_SECONDS } from "../../../data/procedure";
import { hasGeminiKey } from "../../../lib/gemini";
import { prefetchCeremony, runTrial } from "../../../lib/trial";
import { SIDE_LABEL, otherSide, useCourtStore } from "../../../store/useCourtStore";
import type { Side } from "../../../types";
import { CaseInfo } from "../CaseInfo";
import { NotesEditor } from "../NotesEditor";
import { mmss, useCountdown } from "../useCountdown";
import { PrimaryButton, WizardShell } from "./WizardShell";

/** Tayyorgarlik: taymer + qaydlar + ish materiallari. */
export function PrepStep() {
  const mode = useCourtStore((s) => s.mode);
  const playerSide = useCourtStore((s) => s.playerSide);
  const [endsAt] = useState(() => Date.now() + PREP_SECONDS * 1000);
  const left = useCountdown(endsAt);
  const [tab, setTab] = useState<Side>(playerSide);

  useEffect(() => {
    prefetchCeremony();
  }, []);

  useEffect(() => {
    if (left === 0) void runTrial();
  }, [left]);

  const pct = (left / PREP_SECONDS) * 100;
  const sides: Side[] = mode === "friend" ? [playerSide, otherSide(playerSide)] : [playerSide];

  return (
    <WizardShell
      wide
      title="Tayyorgarlik"
      subtitle="Argumentlaringizni qisqa qayd qiling. Qaydlar sud jarayonida chap panelda ochiq turadi."
      footer={
        <div className="flex items-center gap-4">
          {!hasGeminiKey() && <span className="hidden text-xs text-stone-500 md:inline">Demo rejim (Gemini kaliti yo'q)</span>}
          <PrimaryButton onClick={() => void runTrial()}>Tayyorman — sud zaliga kirish</PrimaryButton>
        </div>
      }
    >
      <div className="glass mb-4 flex items-center gap-4 rounded-2xl px-5 py-3">
        <div className="flex-1">
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className={`h-full rounded-full transition-all ${left <= 30 ? "bg-rose-400" : "bg-gold-400"}`} style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-1 text-xs text-stone-400">Vaqt tugaganda sud majlisi avtomatik boshlanadi</p>
        </div>
        <span className={`font-mono text-3xl ${left <= 30 ? "text-rose-300" : "text-gold-300"}`}>{mmss(left)}</span>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="glass flex flex-col rounded-2xl p-5">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-[11px] tracking-[0.25em] text-gold-400 uppercase">Qaydlarim</span>
            {sides.length > 1 && (
              <div className="ml-auto flex rounded-lg bg-black/30 p-0.5 text-xs">
                {sides.map((s, i) => (
                  <button
                    key={s}
                    onClick={() => setTab(s)}
                    className={`rounded-md px-3 py-1 ${tab === s ? "bg-gold-500 font-semibold text-ink-900" : "text-stone-400"}`}
                  >
                    {i + 1}-o'yinchi · {SIDE_LABEL[s]}
                  </button>
                ))}
              </div>
            )}
          </div>
          <NotesEditor key={tab} side={mode === "friend" ? tab : playerSide} tall />
        </div>
        <div className="glass scroll-thin max-h-[52vh] overflow-y-auto rounded-2xl p-5">
          <p className="mb-3 text-[11px] tracking-[0.25em] text-gold-400 uppercase">Ish materiallari</p>
          <CaseInfo />
        </div>
      </div>
    </WizardShell>
  );
}
