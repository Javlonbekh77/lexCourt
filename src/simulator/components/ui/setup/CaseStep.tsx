import { CASES } from "../../../data/cases";
import { useCourtStore } from "../../../store/useCourtStore";
import { PrimaryButton, WizardShell } from "./WizardShell";

const DIFF_COLOR: Record<string, string> = {
  Oson: "text-emerald-300",
  "O'rta": "text-amber-300",
  Qiyin: "text-rose-300",
};

/** Ish tanlash: keyingi ish oldingisini yutgandan keyin ochiladi. */
export function CaseStep() {
  const caseId = useCourtStore((s) => s.caseId);
  const passed = useCourtStore((s) => s.passed);
  const setCaseId = useCourtStore((s) => s.setCaseId);
  const setScreen = useCourtStore((s) => s.setScreen);

  const unlocked = (i: number) => i === 0 || passed.includes(CASES[i - 1].id);
  const selected = CASES.findIndex((c) => c.id === caseId);

  return (
    <WizardShell
      title="Ishni tanlang"
      subtitle="Ishlar ketma-ket ochiladi: keyingisiga o'tish uchun oldingi ishni yutish kerak."
      footer={
        <PrimaryButton disabled={selected < 0 || !unlocked(selected)} onClick={() => setScreen("briefing")}>
          Ish bilan tanishish →
        </PrimaryButton>
      }
    >
      <div className="grid gap-3 md:grid-cols-3">
        {CASES.map((c, i) => {
          const open = unlocked(i);
          const active = c.id === caseId;
          const done = passed.includes(c.id);
          return (
            <button
              key={c.id}
              disabled={!open}
              onClick={() => setCaseId(c.id)}
              className={`glass relative rounded-2xl p-5 text-left transition ${
                !open ? "cursor-not-allowed opacity-45" : active ? "ring-1 ring-gold-400" : "hover:border-white/20"
              }`}
            >
              <div className="mb-4 flex items-center justify-between text-[11px]">
                <span className="font-mono text-stone-500">{String(i + 1).padStart(2, "0")}</span>
                <span className={open ? DIFF_COLOR[c.difficulty] : "text-stone-500"}>
                  {done ? "Yutilgan ✓" : open ? c.difficulty : "Qulflangan"}
                </span>
              </div>
              <p className="text-[11px] tracking-[0.2em] text-gold-400/80 uppercase">{c.category}</p>
              <h3 className="mt-1 font-serif text-2xl leading-tight text-stone-100">{c.title}</h3>
              <p className="mt-2 text-sm text-stone-400">{open ? c.summary : `Ochish uchun "${CASES[i - 1].title}" ishini yuting.`}</p>
              {open && c.full && (
                <p className="mt-4 text-[11px] text-stone-500">
                  {c.witnesses?.length} guvoh · {c.evidence.length} dalil
                </p>
              )}
              {!open && (
                <svg viewBox="0 0 24 24" className="absolute top-5 right-5 h-4 w-4 text-stone-500" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="5" y="11" width="14" height="9" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
              )}
            </button>
          );
        })}
      </div>
    </WizardShell>
  );
}
