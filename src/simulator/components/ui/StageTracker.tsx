import { STAGES } from "../../data/procedure";
import { useCourtStore } from "../../store/useCourtStore";

/** Yuqori markazda: sud majlisining qaysi bosqichida ekanimiz. */
export function StageTracker() {
  const stage = useCourtStore((s) => s.stage);
  const idx = STAGES.findIndex((s) => s.id === stage);

  return (
    <div className="pointer-events-none absolute top-4 left-1/2 z-20 hidden -translate-x-1/2 md:block">
      <div className="glass flex items-center gap-1 rounded-full px-2 py-1.5">
        {STAGES.map((s, i) => (
          <div
            key={s.id}
            className={`rounded-full px-3 py-1 text-[11px] whitespace-nowrap transition ${
              i === idx ? "bg-gold-500 font-semibold text-ink-900" : i < idx ? "text-gold-300/80" : "text-stone-500"
            }`}
          >
            {i < idx ? "✓ " : ""}
            {s.short}
          </div>
        ))}
      </div>
    </div>
  );
}
