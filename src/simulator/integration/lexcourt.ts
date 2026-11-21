/**
 * LexCourt (asosiy frontend) ↔ 3D sud simulyatori ko'prigi.
 *  - LegalCase → simulyator ishi (CourtCase)
 *  - Simulyator hukmi (Verdict) → TrialResult (XP, nishonlar, Result sahifasi)
 */
import type { LegalCase, Mode, Role, TrialResult, TrialScores } from "@/types";
import { getCase, registerCase } from "../data/cases";
import type { CourtCase, Evaluation, Side, Verdict } from "../types";

/** LexCourt ishi → simulyatordagi to'liq tayyorlangan ish (agar bor bo'lsa). */
const SIM_ALIAS: Record<string, string> = {
  "qarz-nizosi": "qarz-nizosi",
  // Iste'molchi ishi — oldindan yozilgan ovozli (VoiceLab) smartfon ssenariysi
  "istemolchi-himoyasi": "telefon",
};

const DIFFICULTY: Record<number, CourtCase["difficulty"]> = { 1: "Oson", 2: "O'rta", 3: "Qiyin" };

const LAWS: Record<string, string[]> = {
  fuqarolik: ["O'zbekiston Respublikasi Fuqarolik kodeksi", "Fuqarolik protsessual kodeksi — dalillar va isbotlash yuki"],
  ijara: ["Fuqarolik kodeksi — mulk ijarasi va turar joy ijarasi qoidalari", "Fuqarolik kodeksi — zararni isbotlash qoidalari"],
  "iste'molchi": ["\"Iste'molchilarning huquqlarini himoya qilish to'g'risida\"gi Qonun", "Fuqarolik kodeksi — oldi-sotdi va tovar sifati"],
  mehnat: ["O'zbekiston Respublikasi Mehnat kodeksi — mehnat shartnomasini bekor qilish", "Mehnat kodeksi — intizomiy jazo tartibi"],
  meros: ["Fuqarolik kodeksi — vorislik (meros) huquqi qoidalari", "Fuqarolik protsessual kodeksi — dalillar"],
};

function lawsFor(area: string): string[] {
  const a = area.toLowerCase().replace(/[’‘`]/g, "'");
  for (const [k, v] of Object.entries(LAWS)) if (a.includes(k)) return v;
  return LAWS.fuqarolik;
}

const plainName = (s: string) => s.replace(/\s*\(.*\)\s*$/, "").trim();

const sentences = (text: string) =>
  (text.match(/[^.!?]+[.!?]+/g) ?? [text]).map((x) => x.trim()).filter((x) => x.length > 3).slice(0, 8);

/** Simulyatorda tayyor ishi bo'lmagan LexCourt ishini avtomatik aylantirish (Gemini AI rejimi). */
function fromLegalCase(lc: LegalCase): CourtCase {
  const p = plainName(lc.parties.plaintiff);
  const d = plainName(lc.parties.defendant);
  return {
    id: lc.id,
    number: `1-${lc.order}/2026`,
    title: lc.title,
    category: lc.legalArea,
    difficulty: DIFFICULTY[lc.difficulty] ?? "O'rta",
    summary: lc.shortDescription,
    story: [lc.facts],
    facts: sentences(lc.facts),
    evidence: lc.evidence.map((e, i) => ({
      id: `e${i + 1}`,
      title: e.replace(/^\s*\d+\s*-\s*dalil\s*:\s*/i, ""),
      detail: "",
      side: "both" as const,
    })),
    relevantLaw: lawsFor(lc.legalArea),
    plaintiff: { name: lc.parties.plaintiff, claim: lc.goals.plaintiff },
    defendant: { name: lc.parties.defendant, position: lc.goals.defendant },
    judgeOpening: `Sud majlisi ochiq deb e'lon qilinadi. ${p} va ${d} o'rtasidagi "${lc.title}" bo'yicha ish ko'riladi.`,
    guide: {
      plaintiff: { goal: lc.goals.plaintiff, mustProve: [], tips: ["Har bir dalilni \"Dalil\" tugmasi bilan taqdim eting.", "Qonun nomini aniq ayting."] },
      defendant: { goal: lc.goals.defendant, mustProve: [], tips: ["Da'vogar dalillaridagi bo'shliqlarni ko'rsating.", "Qonun nomini aniq ayting."] },
    },
    mockReplies: {
      plaintiff: [
        `Hurmatli sud! Ish materiallari da'vogar talabini tasdiqlaydi: ${lc.goals.plaintiff}`,
        "Javobgar o'z vajlarini birorta ishonchli dalil bilan tasdiqlay olmadi.",
        "Shu sababli da'voni to'liq qanoatlantirishingizni so'raymiz.",
      ],
      defendant: [
        `Hurmatli sud! Javobgar da'voni tan olmaydi. ${lc.goals.defendant}`,
        "Da'vogar keltirgan dalillar talablarini to'liq isbotlamaydi.",
        "Shu sababli da'voni rad etishingizni so'raymiz.",
      ],
    },
  };
}

/** LexCourt ishiga mos simulyator ishining identifikatori. */
export function resolveSimCase(lc: LegalCase): string {
  const alias = SIM_ALIAS[lc.id];
  if (alias && getCase(alias)) return alias;
  if (!getCase(lc.id)) registerCase(fromLegalCase(lc));
  return lc.id;
}

export const toSimMode = (m: Mode) => (m === "vs_friend" ? "friend" : "ai") as "friend" | "ai";

/* ------------------------------------------------------------------ */

const clamp10 = (n: number) => Math.max(0, Math.min(10, Math.round(n)));

function scoresFrom(ev: Evaluation | undefined): TrialScores | null {
  if (!ev) return null;
  const s = (id: string) => clamp10((ev.criteria.find((c) => c.id === id)?.score ?? 0) / 2);
  return { logic: s("logic"), evidence: s("evidence"), legalBasis: s("legal"), speech: s("delivery") };
}

/** Simulyator hukmi → LexCourt TrialResult. */
export function toTrialResult(v: Verdict, lc: LegalCase, role: Role, mode: Mode): TrialResult {
  const me = role as Side;
  const other: Side = me === "plaintiff" ? "defendant" : "plaintiff";
  const won = v.winner === me;
  const user = scoresFrom(v.evaluations?.[me]) ?? { logic: 5, evidence: 5, legalBasis: 5, speech: 5 };
  // AI raqib baholanmaydi — natijaga mos taqqoslash ballari
  const opponent =
    scoresFrom(v.evaluations?.[other]) ??
    (Object.fromEntries(
      Object.entries(user).map(([k, val]) => [k, won ? clamp10(Math.min(val - 1, 7)) : clamp10(Math.max(val + 1, 7))]),
    ) as unknown as TrialScores);

  const ev = v.evaluations?.[me];
  const tips = [...(ev?.improvements ?? []), ...(v.advice ?? [])].filter((t, i, a) => t && a.indexOf(t) === i).slice(0, 3);

  return {
    caseId: lc.id,
    role,
    mode,
    verdict: v.summary,
    summary: ev?.summary || v.reasoning || (won ? "Pozitsiyangiz sud tomonidan asosli deb topildi." : "Pozitsiyangiz yetarli darajada asoslanmadi."),
    tips: tips.length ? tips : ["Har bir dalilni aniq faktga bog'lang.", "Qonun nomini aniq ayting.", "Raqibning eng kuchli argumentiga javob bering."],
    userScores: user,
    opponentScores: opponent,
    won,
    finishedAt: new Date().toISOString(),
  };
}
