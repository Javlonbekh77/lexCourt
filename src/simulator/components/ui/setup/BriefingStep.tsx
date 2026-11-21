import { useEffect, useState, type ReactNode } from "react";
import { getCase } from "../../../data/cases";
import { SIDE_LABEL, useCourtStore } from "../../../store/useCourtStore";
import { isEmbedded } from "../../../embed";
import { isScripted, narrate, stopNarration } from "../../../lib/trial";
import { PrimaryButton, WizardShell } from "./WizardShell";

interface Slide {
  title: string;
  body: ReactNode;
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((it, k) => (
        <li key={it} className="fade-up flex gap-3 text-[15px] leading-relaxed text-stone-200" style={{ animationDelay: `${k * 80}ms` }}>
          <span className="mt-2.5 h-px w-3 shrink-0 bg-gold-400" />
          {it}
        </li>
      ))}
    </ul>
  );
}

/** Ish holatini yozuvlar bilan, bo'limma-bo'lim tushuntiradi. */
export function BriefingStep() {
  const c = getCase(useCourtStore((s) => s.caseId));
  const setScreen = useCourtStore((s) => s.setScreen);
  const playerSide = useCourtStore((s) => s.playerSide);
  const [i, setI] = useState(0);
  const [reading, setReading] = useState(-1);
  useEffect(() => () => stopNarration(), []);
  if (!c) return null;

  const narrationIds = c.story?.map((_, k) => `nar_${k + 1}`) ?? [];
  const toggleNarration = () => {
    if (reading >= 0) {
      stopNarration();
      setReading(-1);
    } else void narrate(c.id, narrationIds, setReading);
  };
  const guide = c.guide?.[playerSide] ?? c.guide?.plaintiff;

  const slides: Slide[] = [
    {
      title: "Vaziyat",
      body: c.story ? (
        <div className="space-y-3 text-[15px] leading-relaxed">
          {isScripted(c.id) && (
            <button
              onClick={toggleNarration}
              className="mb-1 inline-flex items-center gap-2 rounded-full border border-gold-400/40 px-3 py-1 text-xs text-gold-300 transition hover:bg-gold-400/10"
            >
              {reading >= 0 ? "■ To'xtatish" : "▶ Tinglash"}
            </button>
          )}
          {c.story.map((p, k) => (
            <p
              key={k}
              className={`fade-up transition-colors ${reading < 0 ? "text-stone-200" : reading === k ? "text-stone-50" : "text-stone-500"}`}
              style={{ animationDelay: `${k * 90}ms` }}
            >
              {p}
            </p>
          ))}
        </div>
      ) : (
        <Bullets items={[c.summary]} />
      ),
    },
    ...(c.timeline
      ? [
          {
            title: "Xronologiya",
            body: (
              <ol className="relative space-y-3 border-l border-white/10 pl-5">
                {c.timeline.map((t, k) => (
                  <li key={t.date} className="fade-up" style={{ animationDelay: `${k * 70}ms` }}>
                    <span className="absolute -left-[3px] mt-2 h-1.5 w-1.5 rounded-full bg-gold-400" />
                    <p className="font-mono text-xs text-gold-300">{t.date}</p>
                    <p className="text-[15px] text-stone-200">{t.event}</p>
                  </li>
                ))}
              </ol>
            ),
          },
        ]
      : []),
    {
      title: "Tomonlar",
      body: (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 p-4">
            <p className="text-[11px] tracking-[0.2em] text-sky-300 uppercase">Da'vogar</p>
            <p className="mt-1 font-semibold text-stone-100">{c.plaintiff.name}</p>
            <p className="mt-2 text-sm text-stone-300">{c.plaintiff.claim}</p>
          </div>
          <div className="rounded-xl border border-white/10 p-4">
            <p className="text-[11px] tracking-[0.2em] text-cyan-300 uppercase">Javobgar</p>
            <p className="mt-1 font-semibold text-stone-100">{c.defendant.name}</p>
            <p className="mt-2 text-sm text-stone-300">{c.defendant.position}</p>
          </div>
        </div>
      ),
    },
    { title: "Faktlar", body: <Bullets items={c.facts} /> },
    {
      title: "Dalillar",
      body: (
        <div className="space-y-2">
          {c.evidence.map((e, k) => (
            <div key={e.id} className="fade-up flex gap-4 rounded-xl border border-white/10 p-3" style={{ animationDelay: `${k * 70}ms` }}>
              <span className="font-mono text-xs text-gold-300">№{k + 1}</span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-stone-100">{e.title}</p>
                <p className="text-sm text-stone-400">{e.detail}</p>
              </div>
              <span className="text-[11px] text-stone-500">{e.side === "both" ? "Ikkala tomon" : SIDE_LABEL[e.side]}</span>
            </div>
          ))}
        </div>
      ),
    },
    ...(c.witnesses?.length
      ? [
          {
            title: "Guvohlar",
            body: (
              <div className="space-y-2">
                {c.witnesses.map((w, k) => (
                  <div key={w.id} className="fade-up rounded-xl border border-white/10 p-4" style={{ animationDelay: `${k * 80}ms` }}>
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-semibold text-stone-100">{w.name}</p>
                      <span className={`text-[11px] ${w.side === "plaintiff" ? "text-sky-300" : "text-cyan-300"}`}>{SIDE_LABEL[w.side]} guvohi</span>
                    </div>
                    <p className="text-sm text-stone-400">{w.title}</p>
                    <p className="mt-2 text-sm text-stone-300">{w.statement}</p>
                  </div>
                ))}
                <p className="pt-1 text-xs text-stone-500">Sud jarayonida guvohingizni chaqirib, savol berasiz. Raqib guvohiga qarshi so'roq o'tkazasiz.</p>
              </div>
            ),
          },
        ]
      : []),
    { title: "Tegishli qonunchilik", body: <Bullets items={c.relevantLaw} /> },
    ...(guide
      ? [
          {
            title: "Sizning vazifangiz",
            body: (
              <div className="space-y-5">
                <p className="text-[15px] leading-relaxed text-stone-100">{guide.goal}</p>
                <div>
                  <p className="mb-2 text-[11px] tracking-[0.2em] text-stone-500 uppercase">Nimani isbotlash kerak</p>
                  <ol className="space-y-2">
                    {guide.mustProve.map((m, k) => (
                      <li key={m} className="flex gap-3 text-sm text-stone-200">
                        <span className="font-mono text-gold-300">{k + 1}.</span>
                        {m}
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="rounded-xl border border-gold-400/25 p-4">
                  <p className="mb-2 text-[11px] tracking-[0.2em] text-gold-300 uppercase">Maslahatlar</p>
                  <ul className="space-y-1.5 text-sm text-stone-300">
                    {guide.tips.map((t) => (
                      <li key={t}>— {t}</li>
                    ))}
                  </ul>
                </div>
                <p className="text-xs text-stone-500">Ball 100 tadan: huquqiy asos, argumentatsiya, dalillar, guvoh so'rog'i, notiqlik — har biri 20 ball. 60+ ball — ish yutiladi.</p>
              </div>
            ),
          },
        ]
      : []),
  ];

  const s = slides[i];
  const last = i === slides.length - 1;

  return (
    <WizardShell
      title={c.title}
      subtitle={`${c.category} · Ish № ${c.number}`}
      footer={
        last ? (
          <PrimaryButton
            onClick={() => {
              stopNarration();
              setScreen(isEmbedded() ? "rules" : "side");
            }}
          >
            {isEmbedded() ? "Qoidalar bilan tanishish →" : "Tomonni tanlash →"}
          </PrimaryButton>
        ) : (
          <PrimaryButton onClick={() => setI(i + 1)}>Keyingisi →</PrimaryButton>
        )
      }
    >
      <div key={i} className="glass fade-up mx-auto max-w-2xl rounded-2xl p-7">
        <div className="mb-5 flex items-baseline justify-between">
          <h3 className="font-serif text-3xl text-stone-100">{s.title}</h3>
          <span className="font-mono text-xs text-stone-500">
            {i + 1} / {slides.length}
          </span>
        </div>
        {s.body}
      </div>
      <div className="mt-5 flex justify-center gap-1.5">
        {slides.map((sl, k) => (
          <button
            key={sl.title}
            onClick={() => setI(k)}
            aria-label={sl.title}
            className={`h-1 rounded-full transition-all ${k === i ? "w-8 bg-gold-400" : "w-4 bg-white/15 hover:bg-white/30"}`}
          />
        ))}
      </div>
    </WizardShell>
  );
}
