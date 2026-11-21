import { useEffect, useState } from "react";
import { ROLE_LABEL, sideOwnerLabel, useCourtStore } from "../../store/useCourtStore";
import type { Role, Side } from "../../types";

const ROLE_COLOR: Record<Role, string> = {
  judge: "text-gold-300",
  clerk: "text-violet-300",
  witness: "text-emerald-300",
  plaintiff: "text-sky-300",
  defendant: "text-cyan-300",
};

/** Jonli matnning oxirgi ~16 so'zi */
const lastWords = (t: string) => t.split(/\s+/).slice(-16).join(" ");

/** Uzun nutqda faqat joriy gapni ko'rsatamiz (minimal subtitr). */
function currentSentence(text: string, shown: number): string {
  const parts = text.match(/[^.!?]+[.!?]+["»]?\s*|[^.!?]+$/g) ?? [text];
  let start = 0;
  for (const p of parts) {
    const end = start + p.length;
    if (shown <= end) return p.slice(0, shown - start).trim();
    start = end;
  }
  return parts[parts.length - 1].trim();
}

/** Gapirayotgan shaxs nutqi — yozuv mashinkasi effekti bilan. */
export function Subtitles() {
  const subtitle = useCourtStore((s) => s.subtitle);
  const speaking = useCourtStore((s) => s.speaking);
  const liveCaption = useCourtStore((s) => s.liveCaption);
  const turn = useCourtStore((s) => s.turn);
  const mode = useCourtStore((s) => s.mode);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    setShown(0);
    if (!subtitle) return;
    const id = setInterval(() => setShown((n) => (n >= subtitle.text.length ? n : n + 1)), 55);
    return () => clearInterval(id);
  }, [subtitle]);

  if (liveCaption !== null && turn) {
    return (
      <div className="pointer-events-none absolute bottom-36 left-1/2 z-20 w-[min(860px,92vw)] -translate-x-1/2 text-center">
        <p className="mb-1 text-xs font-semibold tracking-[0.25em] text-rose-300 uppercase">
          {sideOwnerLabel(turn.side)} · jonli
        </p>
        <p className="font-serif text-2xl leading-relaxed text-stone-50 [text-shadow:0_1px_12px_rgba(0,0,0,0.9)] md:text-[26px]">
          {lastWords(liveCaption) || "…"}
        </p>
      </div>
    );
  }
  if (!subtitle || speaking !== subtitle.role) return null;
  const isSide = subtitle.role === "plaintiff" || subtitle.role === "defendant";
  const label = subtitle.label
    ? `${ROLE_LABEL[subtitle.role]} · ${subtitle.label}`
    : isSide && mode === "ai" ? `${sideOwnerLabel(subtitle.role as Side)} · ${ROLE_LABEL[subtitle.role]}` : ROLE_LABEL[subtitle.role];

  return (
    <div className="pointer-events-none absolute bottom-36 left-1/2 z-20 w-[min(860px,92vw)] -translate-x-1/2 text-center fade-up">
      <p className={`mb-1 text-xs font-semibold tracking-[0.25em] uppercase ${ROLE_COLOR[subtitle.role]}`}>{label}</p>
      <p className="font-serif text-2xl leading-relaxed text-stone-50 [text-shadow:0_1px_12px_rgba(0,0,0,0.9)] md:text-[26px]">
        {currentSentence(subtitle.text, shown)}
      </p>
    </div>
  );
}
