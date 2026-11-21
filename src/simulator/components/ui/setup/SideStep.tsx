import { useEffect } from "react";
import { getCase } from "../../../data/cases";
import { useCourtStore } from "../../../store/useCourtStore";
import type { Side } from "../../../types";
import { isScripted } from "../../../lib/trial";
import { PrimaryButton, WizardShell } from "./WizardShell";

export function SideStep() {
  const c = getCase(useCourtStore((s) => s.caseId));
  const mode = useCourtStore((s) => s.mode);
  const side = useCourtStore((s) => s.playerSide);
  const setSide = useCourtStore((s) => s.setPlayerSide);
  const setScreen = useCourtStore((s) => s.setScreen);
  // Ssenariy rejimida (1-ish) AI javobgar tomonini himoya qiladi — o'yinchi da'vogar
  const locked = !!c && isScripted(c.id) && mode === "ai";
  useEffect(() => {
    if (locked && side !== "plaintiff") setSide("plaintiff");
  }, [locked, side, setSide]);
  if (!c) return null;

  const cards: { id: Side; title: string; who: string; goal: string; tip: string }[] = [
    {
      id: "plaintiff",
      title: "Da'vogar vakili",
      who: c.plaintiff.name,
      goal: c.plaintiff.claim,
      tip: "Siz birinchi gapirasiz va isbotlash tashabbusi sizda.",
    },
    {
      id: "defendant",
      title: "Javobgar vakili",
      who: c.defendant.name,
      goal: c.defendant.position,
      tip: "Da'vogarni tinglab, uning dalillaridagi bo'shliqlarni topasiz.",
    },
  ];

  const opponent = mode === "ai" ? "AI advokat" : "2-o'yinchi";

  return (
    <WizardShell
      title={mode === "ai" ? "Qaysi tomonni himoya qilasiz?" : "1-o'yinchi qaysi tomonni oladi?"}
      subtitle={locked ? "Bu ishda siz da'vogar vakilisiz, javobgar tomonini AI advokat himoya qiladi." : `Qolgan tomonni ${opponent} himoya qiladi.`}
      footer={<PrimaryButton onClick={() => setScreen("rules")}>Qoidalar bilan tanishish →</PrimaryButton>}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {cards.map((k) => {
          const active = side === k.id;
          return (
            <button
              key={k.id}
              disabled={locked && k.id === "defendant"}
              onClick={() => setSide(k.id)}
              className={`glass rounded-2xl p-7 text-left transition disabled:cursor-not-allowed ${active ? "ring-1 ring-gold-400" : "opacity-60 hover:opacity-100"}`}
            >
              <div className="flex items-center justify-between">
                <p className="text-[11px] tracking-[0.25em] text-gold-400 uppercase">{k.id === "plaintiff" ? "Chap stol" : "O'ng stol"}</p>
                <span className={`rounded-full px-3 py-1 text-xs ${active ? "bg-gold-500 font-semibold text-ink-900" : "bg-white/5 text-stone-400"}`}>
                  {active ? (mode === "ai" ? "Siz" : "1-o'yinchi") : opponent}
                </span>
              </div>
              <h3 className="mt-3 font-serif text-3xl text-stone-100">{k.title}</h3>
              <p className="mt-1 text-sm text-stone-400">{k.who}</p>
              <div className="mt-4 rounded-xl bg-black/25 p-3">
                <p className="text-[11px] tracking-[0.2em] text-gold-400 uppercase">Maqsad</p>
                <p className="mt-1 text-sm text-stone-200">{k.goal}</p>
              </div>
              <p className="mt-3 text-xs text-stone-400">{k.tip}</p>
            </button>
          );
        })}
      </div>
    </WizardShell>
  );
}
