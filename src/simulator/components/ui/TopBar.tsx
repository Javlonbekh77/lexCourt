import { getCase } from "../../data/cases";
import { isEmbedded } from "../../embed";
import { exitTrial, skipCurrent, skipToVerdict } from "../../lib/trial";
import { useCourtStore } from "../../store/useCourtStore";

/** Yuqori panel: nom, joriy ish, xatoliklar va chiqish. */
export function TopBar() {
  const caseId = useCourtStore((s) => s.caseId);
  const error = useCourtStore((s) => s.error);
  const screen = useCourtStore((s) => s.screen);
  const stage = useCourtStore((s) => s.stage);
  const c = getCase(caseId);

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between p-4">
      <div className="pointer-events-auto flex items-center gap-3">
        <span className="h-6 w-px bg-gold-400" />
        <div>
          <p className="font-serif text-xl leading-none text-gold-300">AI Sud Simulyatori</p>
          {c && screen !== "mode" && (
            <p className="mt-1 text-xs text-stone-400">
              {c.title} · {c.category}
            </p>
          )}
        </div>
      </div>
      <div className="pointer-events-auto flex items-center gap-2">
        {error && <span className="rounded-lg bg-rose-500/20 px-3 py-1.5 text-xs text-rose-200">{error}</span>}
        {screen === "trial" && stage !== "decision" && (
          <>
            <button
              onClick={skipCurrent}
              title="Joriy nutqni o'tkazib yuborish"
              className="glass rounded-lg px-2.5 py-1.5 text-xs text-amber-300 hover:text-amber-100 border border-amber-500/30"
            >
              Nutqni o'tkazish ⏭
            </button>
            <button
              onClick={skipToVerdict}
              title="To'g'ridan-to'g'ri sud qarori va baholashga o'tish"
              className="glass rounded-lg px-2.5 py-1.5 text-xs text-gold-300 hover:text-white border border-gold-400/40"
            >
              Hukmga o'tish ⚖️
            </button>
          </>
        )}
        {(screen !== "mode" || isEmbedded()) && (
          <button onClick={exitTrial} className="glass rounded-lg px-3 py-1.5 text-xs text-stone-300 hover:text-white">
            {isEmbedded() ? "Chiqish" : "Bosh menyu"}
          </button>
        )}
      </div>
    </header>
  );
}
