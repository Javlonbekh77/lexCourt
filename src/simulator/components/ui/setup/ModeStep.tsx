import { useCourtStore } from "../../../store/useCourtStore";
import type { OpponentMode } from "../../../types";
import { PrimaryButton, WizardShell } from "./WizardShell";

const OPTIONS: { id: OpponentMode; title: string; text: string; points: string[] }[] = [
  {
    id: "ai",
    title: "AI advokatga qarshi",
    text: "Qarshingizda — tez, dadil va hech qachon charchamaydigan AI advokat. U har bir zaif gapingizni ushlab oladi.",
    points: ["Yakka o'yin", "AI ovoz bilan javob beradi", "Hukmni AI sudya chiqaradi"],
  },
  {
    id: "friend",
    title: "Do'stga qarshi",
    text: "Bitta qurilmada ikki kishi. Navbatma-navbat ovozli nutq yozasiz, AI sudya esa xolis baho beradi.",
    points: ["2 o'yinchi", "Navbat bilan gapirish", "Kim kuchliroq — sud hal qiladi"],
  },
];

export function ModeStep() {
  const mode = useCourtStore((s) => s.mode);
  const setMode = useCourtStore((s) => s.setMode);
  const setScreen = useCourtStore((s) => s.setScreen);

  return (
    <WizardShell
      title="Kim bilan bahslashasiz?"
      subtitle="AI Sud Simulyatoriga xush kelibsiz. Haqiqiy sud zalida o'z pozitsiyangizni ovoz bilan himoya qilasiz."
      footer={<PrimaryButton onClick={() => setScreen("case")}>Davom etish →</PrimaryButton>}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {OPTIONS.map((o) => {
          const active = mode === o.id;
          return (
            <button
              key={o.id}
              onClick={() => setMode(o.id)}
              className={`glass rounded-2xl p-7 text-left transition ${active ? "ring-2 ring-gold-400" : "opacity-75 hover:opacity-100"}`}
            >
              <h3 className="font-serif text-3xl text-stone-100">{o.title}</h3>
              <p className="mt-2 text-sm text-stone-300">{o.text}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {o.points.map((p) => (
                  <li key={p} className="rounded-full border border-gold-400/25 px-3 py-1 text-xs text-gold-300">
                    {p}
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>
    </WizardShell>
  );
}
