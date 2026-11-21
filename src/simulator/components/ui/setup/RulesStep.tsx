import { PREP_SECONDS, STAGES, durationText } from "../../../data/procedure";
import { useCourtStore } from "../../../store/useCourtStore";
import { PrimaryButton, WizardShell } from "./WizardShell";

const RULES = [
  { title: "Ovoz bilan gapiring", text: "Navbatingizda mikrofonni bosing, gapiring va yana bosib yuboring. Matn bilan yozish ham mumkin." },
  { title: "Vaqt cheklangan", text: "Har bir nutq va savol uchun taymer bor. Vaqt tugasa, yozuv avtomatik yuboriladi." },
  { title: "Guvohlar", text: "O'z guvohingizni chaqirib, 3 tagacha savol berasiz. Raqib guvohiga 1 ta qarshi savol berasiz." },
  { title: "Dalillar", text: "\"Dalil\" tugmasi bilan hujjatni sudga taqdim eting — sudya buni baholashda hisobga oladi." },
  { title: "Sud odobi", text: "Gapirganda o'rningizdan turasiz, sudyaga \"Hurmatli sud\" deb murojaat qilasiz." },
  { title: "Qaydlar", text: "Tayyorgarlikda yozgan qaydlaringiz sud jarayonida chap panelda ochiq turadi." },
];

const CRITERIA = ["Argumentatsiya — mantiq va izchillik", "Huquqiy asos — qonun va dalillarga tayanish", "Ishontirish — aniqlik, ishonch va javob tezligi"];

export function RulesStep() {
  const setScreen = useCourtStore((s) => s.setScreen);

  return (
    <WizardShell
      wide
      title="O'yin qoidalari"
      subtitle="Sud majlisi haqiqiy fuqarolik ishi tartibida, bosqichma-bosqich o'tadi."
      footer={<PrimaryButton onClick={() => setScreen("prep")}>Tushundim — tayyorgarlikka →</PrimaryButton>}
    >
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="glass rounded-2xl p-6">
          <p className="mb-4 text-[11px] tracking-[0.25em] text-gold-400 uppercase">Sud majlisi tartibi</p>
          <ol className="space-y-3">
            {STAGES.map((s, i) => (
              <li key={s.id} className="flex gap-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-gold-400/40 font-serif text-gold-300">{i + 1}</span>
                <div>
                  <p className="font-semibold text-stone-100">
                    {s.title}
                    {s.seconds && (
                      <span className="ml-2 rounded-full bg-white/5 px-2 py-0.5 text-[11px] font-normal text-stone-400">
                        {s.order?.length} nutq × {durationText(s.seconds)}
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-stone-400">{s.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {RULES.map((r) => (
              <div key={r.title} className="glass rounded-2xl p-4">
                <p className="text-sm font-semibold text-stone-100">{r.title}</p>
                <p className="mt-1 text-xs text-stone-400">{r.text}</p>
              </div>
            ))}
          </div>
          <div className="glass rounded-2xl p-5">
            <p className="mb-2 text-[11px] tracking-[0.25em] text-gold-400 uppercase">Sudya nimani baholaydi</p>
            <ul className="space-y-1.5 text-sm text-stone-300">
              {CRITERIA.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-stone-500">Tayyorgarlik uchun {durationText(PREP_SECONDS)} beriladi.</p>
          </div>
        </div>
      </div>
    </WizardShell>
  );
}
