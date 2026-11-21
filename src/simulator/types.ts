export type Side = "plaintiff" | "defendant";
export type Role = "judge" | "clerk" | "witness" | Side;
export type CameraKey = "wide" | "entrance" | Role;
export type OpponentMode = "ai" | "friend";
export type PostureKey = Role | "audience";
export type Posture = "sit" | "stand";

/** O'yindan oldingi bosqichlar (alohida ekranlar) */
export type Screen = "mode" | "case" | "briefing" | "side" | "rules" | "prep" | "trial" | "result";

/** Sud jarayonidagi bosqichlar */
export type StageId = "opening" | "statements" | "evidence" | "debate" | "closing" | "decision";

export type Phase =
  | "idle"
  | "ceremony" // sud zaliga kirish marosimi
  | "speaking" // kimdir gapiryapti
  | "human_turn" // o'yinchi navbati
  | "thinking" // AI/Gemini ishlayapti
  | "deliberation" // sud maslahatxonada
  | "finished";

/** O'yinchidan nima kutilmoqda */
export type TurnKind = "speech" | "callWitness" | "question" | "cross";

export interface Turn {
  side: Side;
  stage: StageId;
  kind: TurnKind;
  seconds: number;
  endsAt: number;
  /** savol rejimida: nechanchi savol / jami */
  index?: number;
  total?: number;
}

export interface TranscriptEntry {
  id: string;
  role: Role;
  text: string;
  audioUrl?: string;
  /** guvoh nomi yoki "dalil" belgisi */
  label?: string;
  ts: number;
}

export interface RoleScore {
  argumentation: number;
  legalBasis: number;
  persuasion: number;
}

export interface Criterion {
  id: string;
  label: string;
  score: number;
  max: number;
  comment: string;
}

/** Ishtirokchi faoliyatini baholash (ball bilan). */
export interface Evaluation {
  criteria: Criterion[];
  total: number;
  max: number;
  strengths: string[];
  improvements: string[];
  summary: string;
}

export interface Verdict {
  winner: Side;
  summary: string;
  reasoning: string;
  scores: Record<Side, RoleScore>;
  advice: string[];
  /** Har bir o'yinchi tomoni uchun batafsil baho */
  evaluations?: Partial<Record<Side, Evaluation>>;
}

export interface SideGuide {
  goal: string;
  mustProve: string[];
  tips: string[];
}

export interface Exhibit {
  id: string;
  title: string;
  detail: string;
  /** Kim taqdim eta oladi */
  side: Side | "both";
}

export interface Witness {
  id: string;
  name: string;
  title: string;
  side: Side;
  gender: "m" | "f";
  /** Avatar kaliti (data/avatars.ts) */
  avatar: string;
  /** Guvoh nimani biladi — AI shu doirada javob beradi */
  statement: string;
  /** Qarshi so'roqda ochilishi mumkin bo'lgan zaif joylar */
  weaknesses: string[];
  mockAnswers: string[];
}

export interface CourtCase {
  id: string;
  number: string;
  title: string;
  category: string;
  difficulty: "Oson" | "O'rta" | "Qiyin";
  summary: string;
  /** Batafsil hikoya (tushuntirish ekrani uchun) */
  story?: string[];
  timeline?: { date: string; event: string }[];
  facts: string[];
  evidence: Exhibit[];
  witnesses?: Witness[];
  relevantLaw: string[];
  plaintiff: { name: string; claim: string };
  defendant: { name: string; position: string };
  judgeOpening: string;
  mockReplies: Record<Side, string[]>;
  /** To'liq tayyorlangan (guvohlar va dalillar bilan) */
  full?: boolean;
  /** Sudya va raqib gaplari oldindan yozilgan (data/scripts/<id>.json) */
  scripted?: boolean;
  /** Har bir tomon uchun: maqsad, nimani isbotlash kerak, maslahatlar */
  guide?: Partial<Record<Side, SideGuide>>;
}
