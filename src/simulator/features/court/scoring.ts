import { CRITERIA } from "../../lib/gemini";
import type { CourtCase, Evaluation, Side, TranscriptEntry } from "../../types";

/** Ish uchun muhim huquqiy kalit so'zlar (zaxira baholash uchun). */
const KEYWORDS = [
  "kafolat",
  "zavod nuqson",
  "isbot",
  "dalolatnoma",
  "ekspertiza",
  "tekshiruv",
  "servis",
  "xulosa",
  "qonun",
  "iste'molchi",
  "chek",
  "sotuvchi",
  "mikrosxema",
  "tirnalish",
  "huquq",
  "talab",
];

const clamp = (n: number) => Math.max(0, Math.min(20, Math.round(n)));

/**
 * Gemini ishlamaganda: nutq hajmi, kalit so'zlar, dalillar, savollar va odobga qarab baholash.
 */
export function heuristicEvaluation(c: CourtCase, history: TranscriptEntry[], side: Side, presented: string[]): Evaluation {
  const mine = history.filter((e) => e.role === side);
  const speeches = mine.filter((e) => !e.label && !e.text.startsWith("("));
  const text = speeches.map((e) => e.text.toLowerCase()).join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  const kw = KEYWORDS.filter((k) => text.includes(k)).length;
  const exhibits = c.evidence.filter((e) => presented.includes(e.id) && (e.side === side || e.side === "both")).length;
  const questions = speeches.filter((e) => e.text.trim().endsWith("?")).length;
  const polite = (text.match(/hurmatli sud/g) ?? []).length;
  const silent = mine.filter((e) => e.text.startsWith("(Vaqt tugadi")).length;

  const scores: Record<string, number> = {
    legal: clamp(4 + kw * 1.6),
    logic: clamp(3 + words / 18 - silent * 3),
    evidence: clamp(3 + exhibits * 5),
    witness: clamp(2 + questions * 4),
    delivery: clamp(6 + polite * 3 + Math.min(6, words / 40) - silent * 4),
  };
  const comments: Record<string, string> = {
    legal: kw >= 5 ? "Huquqiy atamalar va faktlarga yaxshi tayandingiz." : "Qonun nomi va asosiy faktlarni ko'proq tilga oling.",
    logic: words > 120 ? "Pozitsiyangiz izchil bayon qilindi." : "Argumentlar qisqa — har bir fikrni dalil bilan bog'lang.",
    evidence: exhibits ? `${exhibits} ta dalil taqdim etdingiz.` : "Birorta ham dalil taqdim etilmadi.",
    witness: questions ? `Guvohlarga ${questions} ta savol berdingiz.` : "Guvohlarga savol berilmadi.",
    delivery: polite ? "Sud odobiga rioya qildingiz." : "Nutqni \"Hurmatli sud!\" deb boshlashni unutmang.",
  };
  const criteria = CRITERIA.map((cr) => ({ id: cr.id, label: cr.label, max: 20, score: scores[cr.id], comment: comments[cr.id] }));
  const total = criteria.reduce((n, x) => n + x.score, 0);
  const sorted = [...criteria].sort((a, b) => b.score - a.score);

  return {
    criteria,
    total,
    max: 100,
    strengths: sorted.slice(0, 2).map((x) => `${x.label}: ${x.comment}`),
    improvements: sorted.slice(-2).map((x) => `${x.label}: ${x.comment}`),
    summary: "Demo baholash: Gemini kaliti ishlamagani uchun ball nutq hajmi, huquqiy atamalar, dalillar va savollar soniga qarab hisoblandi.",
  };
}

export function rankLabel(points: number): string {
  if (points >= 85) return "A'lo";
  if (points >= 70) return "Yaxshi";
  if (points >= 60) return "Qoniqarli";
  return "Yana urinib ko'ring";
}

/** Ishni "yutish" uchun minimal ball */
export const PASS_POINTS = 60;
