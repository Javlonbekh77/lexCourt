import { useEffect, useState } from "react";
import { getCase } from "../../data/cases";
import { useCourtStore } from "../../store/useCourtStore";
import { CaseInfo } from "./CaseInfo";
import { NotesEditor } from "./NotesEditor";

type Tab = "notes" | "case";

/** Sud jarayonidagi chap panel: qaydlarim + ish materiallari. */
export function LeftPanel() {
  const c = getCase(useCourtStore((s) => s.caseId));
  const mode = useCourtStore((s) => s.mode);
  const playerSide = useCourtStore((s) => s.playerSide);
  const turn = useCourtStore((s) => s.turn);
  const [tab, setTab] = useState<Tab>("notes");
  const [open, setOpen] = useState(true);

  // O'yinchi navbati kelganda qaydlar avtomatik ochiladi
  useEffect(() => {
    if (turn) {
      setOpen(true);
      setTab("notes");
    }
  }, [turn]);

  if (!c) return null;
  const notesSide = mode === "friend" && turn ? turn.side : playerSide;

  return (
    <aside className="glass absolute top-20 left-4 z-20 w-[340px] max-w-[calc(100vw-2rem)] rounded-2xl">
      <div className="flex items-center gap-1 p-2">
        {(
          [
            ["notes", "Qaydlarim"],
            ["case", "Ish"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => {
              setTab(id);
              setOpen(true);
            }}
            className={`rounded-lg px-3 py-1.5 text-xs transition ${open && tab === id ? "bg-gold-500 font-semibold text-ink-900" : "text-stone-400 hover:text-white"}`}
          >
            {label}
          </button>
        ))}
        <button onClick={() => setOpen((o) => !o)} className="ml-auto px-2 text-gold-400" aria-label="Panelni yig'ish">
          {open ? "−" : "+"}
        </button>
      </div>
      {open && (
        <div className="scroll-thin max-h-[56vh] overflow-y-auto px-4 pb-4">
          {tab === "notes" ? <NotesEditor key={notesSide} side={notesSide} /> : <CaseInfo />}
        </div>
      )}
    </aside>
  );
}
