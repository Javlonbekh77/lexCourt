import { useEffect, useRef, useState } from "react";
import { ROLE_LABEL, sideOwnerLabel, useCourtStore } from "../../store/useCourtStore";
import type { Role } from "../../types";

const DOT: Record<Role, string> = {
  judge: "bg-gold-400",
  clerk: "bg-violet-400",
  witness: "bg-emerald-400",
  plaintiff: "bg-sky-400",
  defendant: "bg-cyan-400",
};

/** Sud majlisi bayonnomasi (stenogramma). */
export function TranscriptPanel() {
  const transcript = useCourtStore((s) => s.transcript);
  const mode = useCourtStore((s) => s.mode);
  const [open, setOpen] = useState(true);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth" });
  }, [transcript.length]);

  return (
    <aside className="glass absolute top-20 right-4 z-20 hidden w-[320px] rounded-2xl lg:block">
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between px-5 py-4">
        <span className="text-[11px] tracking-[0.2em] text-gold-400 uppercase">Majlis bayonnomasi</span>
        <span className="text-gold-400">{open ? "−" : "+"}</span>
      </button>
      {open && (
        <div className="scroll-thin max-h-[50vh] space-y-3 overflow-y-auto px-5 pb-5">
          {transcript.length === 0 && <p className="text-sm text-stone-500">Hali hech kim gapirmadi.</p>}
          {transcript.map((e) => (
            <div key={e.id} className="fade-up">
              <div className="mb-0.5 flex items-center gap-2 text-[11px] text-stone-400">
                <span className={`h-1.5 w-1.5 rounded-full ${DOT[e.role]}`} />
                {(e.role === "plaintiff" || e.role === "defendant") && mode === "ai" ? `${sideOwnerLabel(e.role)} · ${ROLE_LABEL[e.role]}` : ROLE_LABEL[e.role]}
                {e.label && <span className={e.label.startsWith("Dalil") ? "text-gold-300" : "text-stone-300"}>· {e.label}</span>}
              </div>
              <p className={`text-[13px] leading-snug ${e.label?.startsWith("Dalil") ? "border-l border-gold-400/50 pl-2 text-gold-100/90" : "text-stone-200"}`}>{e.text}</p>
              {e.audioUrl && <audio src={e.audioUrl} controls className="mt-1 h-8 w-full opacity-80" />}
            </div>
          ))}
          <div ref={end} />
        </div>
      )}
    </aside>
  );
}
