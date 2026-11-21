import { CASES } from "../../data/cases";
import { PASS_POINTS, rankLabel } from "../../features/court/scoring";
import { isEmbedded } from "../../embed";
import { exitTrial, goToCase, playAgain, submitResult } from "../../lib/trial";
import { SIDE_LABEL, sideOwnerLabel, useCourtStore } from "../../store/useCourtStore";
import type { Evaluation, Side } from "../../types";

function ScoreCard({ side, ev, winner }: { side: Side; ev: Evaluation; winner: boolean }) {
  return (
    <div className={`rounded-2xl border p-5 ${winner ? "border-gold-400/40" : "border-white/10"}`}>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[11px] tracking-[0.2em] text-stone-500 uppercase">
            {sideOwnerLabel(side)} · {SIDE_LABEL[side]}
          </p>
          <p className="mt-1 text-sm text-stone-300">{rankLabel(ev.total)}</p>
        </div>
        <p className="font-serif text-5xl leading-none text-stone-50">
          {ev.total}
          <span className="text-lg text-stone-500"> / {ev.max}</span>
        </p>
      </div>

      <div className="mt-5 space-y-3">
        {ev.criteria.map((c) => (
          <div key={c.id}>
            <div className="mb-1 flex justify-between text-xs">
              <span className="text-stone-300">{c.label}</span>
              <span className="font-mono text-stone-400">
                {c.score}/{c.max}
              </span>
            </div>
            <div className="h-1 rounded-full bg-white/10">
              <div className={`h-full rounded-full ${c.score >= 14 ? "bg-emerald-400" : c.score >= 9 ? "bg-gold-400" : "bg-rose-400"}`} style={{ width: `${(c.score / c.max) * 100}%` }} />
            </div>
            {c.comment && <p className="mt-1 text-[11px] text-stone-500">{c.comment}</p>}
          </div>
        ))}
      </div>

      {(ev.strengths.length > 0 || ev.improvements.length > 0) && (
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="mb-1.5 text-[11px] tracking-[0.2em] text-emerald-300/80 uppercase">Kuchli tomonlar</p>
            <ul className="space-y-1 text-xs text-stone-300">
              {ev.strengths.map((s) => (
                <li key={s}>+ {s}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-1.5 text-[11px] tracking-[0.2em] text-gold-300/80 uppercase">Rivojlantirish kerak</p>
            <ul className="space-y-1 text-xs text-stone-300">
              {ev.improvements.map((s) => (
                <li key={s}>— {s}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
      {ev.summary && <p className="mt-4 border-t border-white/10 pt-3 text-xs text-stone-400">{ev.summary}</p>}
    </div>
  );
}

/** Yakuniy natija: kim yutdi, ishtirokchi qanday qatnashdi, ballar. */
export function ResultScreen() {
  const verdict = useCourtStore((s) => s.verdict);
  const mode = useCourtStore((s) => s.mode);
  const playerSide = useCourtStore((s) => s.playerSide);
  const caseId = useCourtStore((s) => s.caseId);
  const passed = useCourtStore((s) => s.passed);
  const best = useCourtStore((s) => s.best);
  if (!verdict) return null;

  const idx = CASES.findIndex((c) => c.id === caseId);
  const next = CASES[idx + 1];
  const embedded = isEmbedded();
  const nextOpen = !embedded && !!next && !!caseId && passed.includes(caseId);
  const won = mode === "ai" ? verdict.winner === playerSide : null;
  const headline = mode === "ai" ? (won ? "Siz yutdingiz" : "Bu safar AI advokat yutdi") : `${sideOwnerLabel(verdict.winner)} yutdi`;
  const sides = (["plaintiff", "defendant"] as Side[]).filter((s) => verdict.evaluations?.[s]);

  return (
    <div className="absolute inset-0 z-40 grid place-items-center bg-black/60 p-4">
      <div className="glass scroll-thin fade-up max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-7">
        <p className="text-center text-[11px] tracking-[0.35em] text-stone-500 uppercase">Hal qiluv qarori</p>
        <h2 className={`mt-2 text-center font-serif text-4xl ${won === false ? "text-rose-300" : "text-stone-50"}`}>{headline}</h2>
        <p className="mt-1 text-center text-sm text-stone-400">
          {verdict.winner === "plaintiff" ? "Da'vo qanoatlantirildi" : "Da'vo rad etildi"}
          {mode === "ai" && ` · o'tish bali ${PASS_POINTS}`}
          {caseId && best[caseId] !== undefined && ` · eng yaxshi natijangiz ${best[caseId]}`}
        </p>

        {sides.length > 0 ? (
          <div className={`mt-6 grid gap-4 ${sides.length > 1 ? "md:grid-cols-2" : ""}`}>
            {sides.map((s) => (
              <ScoreCard key={s} side={s} ev={verdict.evaluations![s]!} winner={verdict.winner === s} />
            ))}
          </div>
        ) : (
          <p className="mt-6 text-center text-sm text-stone-300">{verdict.reasoning}</p>
        )}

        <details className="mt-4 rounded-xl border border-white/10 p-4 text-sm text-stone-300">
          <summary className="cursor-pointer text-[11px] tracking-[0.2em] text-stone-500 uppercase">Hukm matni</summary>
          <p className="mt-2 font-serif text-base leading-relaxed text-stone-200">{verdict.summary}</p>
        </details>

        {next && !embedded && (
          <div className={`mt-3 rounded-xl border p-4 text-sm ${nextOpen ? "border-emerald-400/30 text-emerald-200" : "border-white/10 text-stone-400"}`}>
            {nextOpen
              ? `Keyingi ish ochildi: "${next.title}".`
              : `"${next.title}" ishini ochish uchun kamida ${PASS_POINTS} ball to'plab, bu ishni yutishingiz kerak.`}
          </div>
        )}

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button onClick={playAgain} className="rounded-xl border border-white/10 px-6 py-3 text-sm text-stone-300 hover:border-white/30">
            Qayta o'ynash
          </button>
          <button onClick={exitTrial} className="rounded-xl border border-white/10 px-6 py-3 text-sm text-stone-300 hover:border-white/30">
            {embedded ? "Chiqish" : "Bosh menyu"}
          </button>
          {embedded && (
            <button onClick={submitResult} className="rounded-xl bg-gold-400 px-7 py-3 font-semibold text-ink-900">
              Natijalar va XP →
            </button>
          )}
          {nextOpen && (
            <button onClick={() => goToCase(next.id)} className="rounded-xl bg-gold-400 px-7 py-3 font-semibold text-ink-900">
              Keyingi ish →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
