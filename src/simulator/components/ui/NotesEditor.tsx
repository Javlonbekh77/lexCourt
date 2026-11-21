import { getCase } from "../../data/cases";
import { SIDE_LABEL, useCourtStore } from "../../store/useCourtStore";
import type { Side } from "../../types";

/** Qaydlar: tayyorgarlikda yoziladi, sud jarayonida ham tahrirlanadi. Brauzerda saqlanadi. */
export function NotesEditor({ side, tall }: { side: Side; tall?: boolean }) {
  const c = getCase(useCourtStore((s) => s.caseId));
  const text = useCourtStore((s) => s.notes[side]);
  const setNote = useCourtStore((s) => s.setNote);

  const insert = (line: string) => setNote(side, `${text}${text && !text.endsWith("\n") ? "\n" : ""}• ${line}\n`);
  const chips = c ? [...c.evidence.filter((e) => e.side === side || e.side === "both").map((e) => e.title), ...c.facts.slice(0, 2)] : [];

  return (
    <div className="flex h-full flex-col gap-2">
      <textarea
        value={text}
        onChange={(e) => setNote(side, e.target.value)}
        placeholder={`${SIDE_LABEL[side]} uchun asosiy argumentlar…\n\n1. Asosiy talab / pozitsiya\n2. Eng kuchli dalil\n3. Raqibning kutilgan e'tirozi va javobim`}
        className={`scroll-thin w-full flex-1 resize-none rounded-xl border border-gold-400/20 bg-black/35 p-3 font-mono text-[13px] leading-relaxed text-stone-100 outline-none placeholder:text-stone-500 focus:border-gold-400/60 ${tall ? "min-h-[300px]" : "min-h-[180px]"}`}
      />
      {chips.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {chips.map((ch) => (
            <button
              key={ch}
              onClick={() => insert(ch)}
              title={ch}
              className="max-w-[220px] truncate rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-stone-400 transition hover:border-gold-400/50 hover:text-gold-300"
            >
              + {ch}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
