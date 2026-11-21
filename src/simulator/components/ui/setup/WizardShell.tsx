import type { ReactNode } from "react";
import { useCourtStore } from "../../../store/useCourtStore";
import { isEmbedded } from "../../../embed";
import { exitTrial } from "../../../lib/trial";
import type { Screen } from "../../../types";

const STEPS: { id: Screen; label: string }[] = [
  { id: "mode", label: "Raqib" },
  { id: "case", label: "Ish" },
  { id: "briefing", label: "Vaziyat" },
  { id: "side", label: "Tomon" },
  { id: "rules", label: "Qoidalar" },
  { id: "prep", label: "Tayyorgarlik" },
];

interface Props {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
}

/** Bosqichma-bosqich sozlash ekranlari uchun umumiy qobiq: progress, sarlavha, orqaga tugmasi. */
export function WizardShell({ title, subtitle, children, footer, wide }: Props) {
  const screen = useCourtStore((s) => s.screen);
  const setScreen = useCourtStore((s) => s.setScreen);
  // LexCourt ichida raqib, ish va tomon allaqachon tanlangan
  const steps = isEmbedded() ? STEPS.filter((s) => s.id === "briefing" || s.id === "rules" || s.id === "prep") : STEPS;
  const idx = steps.findIndex((s) => s.id === screen);

  return (
    <div className="absolute inset-0 z-30 overflow-y-auto bg-ink-900/80">
      <div className={`mx-auto flex min-h-full flex-col px-4 pt-20 pb-8 ${wide ? "max-w-6xl" : "max-w-4xl"}`}>
        {/* progress */}
        <div className="mb-8 flex items-center justify-center gap-1.5 md:gap-2">
          {steps.map((s, i) => (
            <div key={s.id} className="flex items-center gap-1.5 md:gap-2">
              <div
                className={`flex items-center gap-2 rounded-full px-2.5 py-1 text-[11px] transition md:px-3 ${
                  i === idx
                    ? "bg-gold-500 font-semibold text-ink-900"
                    : i < idx
                      ? "bg-gold-500/20 text-gold-300"
                      : "bg-white/5 text-stone-500"
                }`}
              >
                <span>{i < idx ? "✓" : i + 1}</span>
                <span className="hidden sm:inline">{s.label}</span>
              </div>
              {i < steps.length - 1 && <span className={`h-px w-3 md:w-6 ${i < idx ? "bg-gold-400/60" : "bg-white/10"}`} />}
            </div>
          ))}
        </div>

        <div key={screen} className="fade-up flex-1">
          <div className="mb-6 text-center">
            <h2 className="font-serif text-4xl font-semibold text-gold-300 md:text-5xl">{title}</h2>
            {subtitle && <p className="mx-auto mt-2 max-w-xl text-sm text-stone-300">{subtitle}</p>}
          </div>
          {children}
        </div>

        <div className="mt-8 flex items-center justify-between gap-3">
          {idx > 0 ? (
            <button onClick={() => setScreen(steps[idx - 1].id)} className="rounded-xl px-4 py-2.5 text-sm text-stone-400 transition hover:text-white">
              ← Orqaga
            </button>
          ) : isEmbedded() ? (
            <button onClick={exitTrial} className="rounded-xl px-4 py-2.5 text-sm text-stone-400 transition hover:text-white">
              ← Ish materiallariga qaytish
            </button>
          ) : (
            <span />
          )}
          {footer}
        </div>
      </div>
    </div>
  );
}

export function PrimaryButton({ children, onClick, disabled }: { children: ReactNode; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="rounded-xl bg-gold-400 px-7 py-3 font-semibold text-ink-900 transition hover:brightness-110 disabled:opacity-40"
    >
      {children}
    </button>
  );
}
