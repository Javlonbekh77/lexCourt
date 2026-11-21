import type { Side, StageId } from "../types";

export interface StageDef {
  id: StageId;
  title: string;
  short: string;
  description: string;
  /** Har bir nutq uchun vaqt (soniya) */
  seconds?: number;
  /** Bosqichdagi nutqlar navbati */
  order?: Side[];
}

/** Fuqarolik ishi bo'yicha sud majlisining soddalashtirilgan tartibi. */
export const STAGES: StageDef[] = [
  {
    id: "opening",
    title: "Sud majlisini ochish",
    short: "Ochilish",
    description: "Kotib hammani tik turishga chaqiradi, sudya kiradi va majlisni ochadi. Tomonlarga huquqlari tushuntiriladi.",
  },
  {
    id: "statements",
    title: "Tomonlarning tushuntirishlari",
    short: "Tushuntirish",
    description: "Har bir tomon o'z pozitsiyasini, asosiy faktlar va dalillarni bayon qiladi.",
    seconds: 90,
    order: ["plaintiff", "defendant"],
  },
  {
    id: "evidence",
    title: "Dalillar va guvohlar",
    short: "Guvohlar",
    description:
      "Har bir tomon o'z guvohini chaqiradi va savol beradi. Raqib qarshi so'roq o'tkazadi. Istalgan nutqda dalil taqdim etish mumkin.",
    order: ["plaintiff", "defendant"],
  },
  {
    id: "debate",
    title: "Sud muhokamasi",
    short: "Muhokama",
    description: "Tomonlar bir-birining dalillariga e'tiroz bildiradi va o'z argumentlarini kuchaytiradi.",
    seconds: 60,
    order: ["plaintiff", "defendant"],
  },
  {
    id: "closing",
    title: "Replika va yakuniy so'z",
    short: "Yakuniy so'z",
    description: "Qisqa xulosa: nega sud aynan sizning foydangizga qaror chiqarishi kerak.",
    seconds: 45,
    order: ["plaintiff", "defendant"],
  },
  {
    id: "decision",
    title: "Hal qiluv qarori",
    short: "Qaror",
    description: "Sud maslahatxonaga chiqadi, so'ng hammaga tik turgan holda hal qiluv qarori o'qiladi.",
  },
];

export const PREP_SECONDS = 180;
/** Guvoh so'rog'i: savollar soni va har bir savol uchun vaqt */
export const DIRECT_QUESTIONS = 3;
export const CROSS_QUESTIONS = 1;
export const QUESTION_SECONDS = 40;
export const CALL_WITNESS_SECONDS = 30;

export const stageOf = (id: StageId | null) => STAGES.find((s) => s.id === id);

export function durationText(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  if (m && s) return `${m} daqiqa ${s} soniya`;
  if (m) return `${m} daqiqa`;
  return `${s} soniya`;
}

/** Sudyaning protsessual gaplari. */
export const LINES = {
  allRise: "Hammani tik turishga so'rayman! Sud kelmoqda!",
  sitDown: "O'tiring.",
  rights:
    "Tomonlarga protsessual huquq va majburiyatlari tushuntirildi. Sud tarkibiga rad qilish bo'yicha arizalar yo'q. Ishni mazmunan ko'rishga o'tamiz.",
  stageIntro: {
    statements: "Tomonlarning tushuntirishlarini tinglaymiz.",
    evidence: "Dalillarni tekshirish va guvohlarni so'roq qilishga o'tamiz.",
    debate: "Sud muhokamasiga o'tamiz. Tomonlar, bir-biringizning dalillariga javob bering.",
    closing: "Tomonlarga replika va yakuniy so'z beriladi. Qisqa va aniq bo'ling.",
  } as Record<string, string>,
  giveFloor: (side: Side, sec: number, again: boolean) =>
    `${side === "plaintiff" ? "Da'vogar" : "Javobgar"} vakili, ${again ? "javobingizni" : "so'z sizga"}. Vaqtingiz — ${durationText(sec)}.`,
  timeUp: "Vaqt tugadi.",
  callWitness: (side: Side) =>
    `${side === "plaintiff" ? "Da'vogar" : "Javobgar"} vakili, guvohingiz bormi? Uni chaqirishingiz mumkin.`,
  noWitness: "Guvoh chaqirilmadi. Davom etamiz.",
  witnessOath: (name: string) =>
    `Guvoh ${name}, minbarga chiqing. Siz bila turib yolg'on ko'rsatma berganlik uchun javobgarlik haqida ogohlantirilasiz. Savollarga javob bering.`,
  crossExam: (side: Side) => `${side === "plaintiff" ? "Da'vogar" : "Javobgar"} vakili, qarshi so'roq uchun savolingiz bormi?`,
  witnessDismissed: "Rahmat, guvoh. O'z joyingizga o'tishingiz mumkin.",
  retire: "Sud hal qiluv qarorini chiqarish uchun maslahatxonaga chiqadi.",
  verdictRise: "Hammani tik turishga so'rayman!",
  verdictPrefix: "O'zbekiston Respublikasi nomidan. ",
  closingSession: "Sud majlisi yopiq deb e'lon qilinadi.",
};
