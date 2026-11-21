import { getCase } from "../../data/cases";
import { SIDE_LABEL, useCourtStore } from "../../store/useCourtStore";

/** Dalil taqdim etilganda ekran markazida chiqadigan karta. */
export function ExhibitCard() {
  const shown = useCourtStore((s) => s.exhibitShown);
  const c = getCase(useCourtStore((s) => s.caseId));
  const idx = c?.evidence.findIndex((e) => e.id === shown?.id) ?? -1;
  if (!shown || !c || idx < 0) return null;
  const ex = c.evidence[idx];

  return (
    <div className="pointer-events-none absolute top-24 left-1/2 z-30 w-[min(440px,90vw)] -translate-x-1/2">
      <div key={ex.id} className="fade-up rounded-xl border border-gold-400/40 bg-[#f4efe4] p-5 text-ink-900 shadow-2xl">
        <div className="flex items-center justify-between text-[11px] tracking-[0.2em] uppercase">
          <span className="text-stone-500">Dalil № {idx + 1}</span>
          <span className="text-stone-500">{SIDE_LABEL[shown.side]} taqdim etdi</span>
        </div>
        <p className="mt-2 font-serif text-2xl leading-tight">{ex.title}</p>
        <p className="mt-2 text-sm text-stone-700">{ex.detail}</p>
        <div className="mt-4 h-px bg-stone-300" />
        <p className="mt-2 text-right font-mono text-[10px] text-stone-400">Ish № {c.number}</p>
      </div>
    </div>
  );
}
