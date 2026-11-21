import { getCase } from "../../data/cases";
import { SIDE_LABEL, useCourtStore } from "../../store/useCourtStore";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-1.5 text-[11px] tracking-[0.2em] text-stone-500 uppercase">{title}</h4>
      {children}
    </div>
  );
}

/** Ish materiallari (qisqa ma'lumotnoma). */
export function CaseInfo() {
  const c = getCase(useCourtStore((s) => s.caseId));
  const presented = useCourtStore((s) => s.presentedExhibits);
  if (!c) return null;
  return (
    <div className="space-y-4 text-[13px]">
      <p className="text-stone-300">{c.summary}</p>
      <div className="space-y-1.5">
        <p>
          <span className="text-sky-300">Da'vogar:</span> <span className="text-stone-300">{c.plaintiff.claim}</span>
        </p>
        <p>
          <span className="text-cyan-300">Javobgar:</span> <span className="text-stone-300">{c.defendant.position}</span>
        </p>
      </div>
      <Section title="Faktlar">
        <ul className="space-y-1 text-stone-300">
          {c.facts.map((f) => (
            <li key={f}>— {f}</li>
          ))}
        </ul>
      </Section>
      <Section title="Dalillar">
        <ul className="space-y-1.5">
          {c.evidence.map((e, i) => (
            <li key={e.id} className={presented.includes(e.id) ? "text-stone-500 line-through" : "text-stone-300"}>
              <span className="font-mono text-gold-300/80">№{i + 1}</span> {e.title}
              <span className="text-stone-500"> · {e.side === "both" ? "ikkala tomon" : SIDE_LABEL[e.side].toLowerCase()}</span>
            </li>
          ))}
        </ul>
      </Section>
      {c.witnesses?.length ? (
        <Section title="Guvohlar">
          <ul className="space-y-1.5 text-stone-300">
            {c.witnesses.map((w) => (
              <li key={w.id}>
                {w.name} <span className="text-stone-500">— {w.title}</span>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
      <Section title="Qonunchilik">
        <ul className="space-y-1 text-stone-300">
          {c.relevantLaw.map((l) => (
            <li key={l}>— {l}</li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
