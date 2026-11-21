import { getCase, getWitness } from "../data/cases";
import { CALL_WITNESS_SECONDS, CROSS_QUESTIONS, DIRECT_QUESTIONS, LINES, QUESTION_SECONDS, STAGES } from "../data/procedure";
import telefonScript from "../data/scripts/telefon.json";
import qarzScript from "../data/scripts/qarz.json";
import { getEmbed } from "../embed";
import { heuristicEvaluation, PASS_POINTS } from "../features/court/scoring";
import { preloadPrerecorded, profileForRole, speak, stopSpeaking, unlockAudio, type Recording } from "../features/court/voice";
import { isHumanSide, otherSide, useCourtStore } from "../store/useCourtStore";
import type { CourtCase, Evaluation, Role, Side, StageId, TurnKind, Verdict, Witness } from "../types";
import { evaluatePerformance, hasGeminiKey, judgeVerdict, lawyerQuestion, lawyerSpeech, transcribe, witnessAnswer, type AudioInput } from "./gemini";

const S = () => useCourtStore.getState();

/* ------------------------------------------------------------------ */
/*  Bekor qilish va o'tkazib yuborish                                   */
/* ------------------------------------------------------------------ */

let runId = 0;
class Aborted extends Error {}
const alive = (id: number) => {
  if (id !== runId) throw new Aborted();
};

/** O'tkazib yuborish mumkin bo'lgan kutishlar */
const waiters = new Set<() => void>();
const wait = (ms: number) =>
  new Promise<void>((r) => {
    const done = () => {
      clearTimeout(t);
      waiters.delete(done);
      r();
    };
    const t = setTimeout(done, ms);
    waiters.add(done);
  });

/** "O'tkazib yuborish": joriy gap va kutishni darhol tugatadi. */
export function skipCurrent(): void {
  stopSpeaking();
  [...waiters].forEach((w) => w());
}

/** Avatar animatsiyalari bilan bir xil vaqtlar. */
export const JUDGE_WALK_MS = 5200;
export const WITNESS_WALK_MS = 5600;

/* ------------------------------------------------------------------ */
/*  O'yinchi kiritishi                                                  */
/* ------------------------------------------------------------------ */

export interface HumanInput {
  recording?: Recording;
  text?: string;
  timedOut?: boolean;
  /** callWitness: tanlangan guvoh (null — chaqirmaslik) */
  witnessId?: string | null;
  /** savol rejimida: so'roqni tugatish */
  done?: boolean;
}

let resolveHuman: ((i: HumanInput) => void) | null = null;

/** UI chaqiradi: o'yinchi harakat qildi (nutq, savol, guvoh tanlovi) yoki vaqt tugadi. */
export function submitHuman(input: HumanInput): void {
  resolveHuman?.(input);
  resolveHuman = null;
}

async function humanAction(side: Side, stage: StageId, kind: TurnKind, seconds: number, extra?: { index: number; total: number }) {
  const s = S();
  s.setTurn({ side, stage, kind, seconds, endsAt: Date.now() + seconds * 1000, ...extra });
  s.setPhase("human_turn");
  const input = await new Promise<HumanInput>((r) => (resolveHuman = r));
  S().setTurn(null);
  S().setSpeaking(null);
  S().setLiveCaption(null);
  return input;
}

/** O'yinchi kiritgan narsani bayonnomaga yozadi. Audio bo'lsa — Gemini fonda aniq matnga o'giradi. */
function recordHuman(side: Side, input: HumanInput, kind: "speech" | "question"): { entryId: string; audio?: AudioInput } {
  if (input.text) return { entryId: S().addEntry({ role: side, text: input.text }) };
  if (input.recording) {
    const fallback = input.recording.liveTranscript || (kind === "question" ? "(ovozli savol)" : "(ovozli nutq)");
    const entryId = S().addEntry({ role: side, text: fallback, audioUrl: input.recording.url });
    return { entryId, audio: input.recording.audio };
  }
  return { entryId: S().addEntry({ role: side, text: "(Vaqt tugadi — nutq so'zlanmadi)" }) };
}

/** Rasmiy matn — Gemini transkripsiyasi (Web Speech'dan aniqroq). Xato bo'lsa jonli matn qoladi. */
function transcribeInBackground(entryId: string, audio?: AudioInput) {
  if (!audio || !hasGeminiKey()) return;
  void transcribe(audio)
    .then((t) => t && S().updateEntry(entryId, t))
    .catch((err) => console.warn("Transkripsiya xatosi — Web Speech matni qoldi", err));
}

/* ------------------------------------------------------------------ */
/*  Gapirish                                                            */
/* ------------------------------------------------------------------ */

function requireCase(): CourtCase {
  const c = getCase(S().caseId);
  if (!c) throw new Error("Ish tanlanmagan");
  return c;
}

interface SayExtra {
  label?: string;
  gender?: "m" | "f";
  /** Oldindan yozilgan gap identifikatori */
  lineId?: string;
}

/** Rol gapiradi: kamera o'tadi, subtitr chiqadi, ovoz o'qiladi. */
export async function say(role: Role, text: string, log = true, extra: SayExtra = {}): Promise<void> {
  const s = S();
  s.setActiveSpeaker(role);
  if (s.screen === "trial") s.setPhase("speaking");
  s.setStatusText(null);
  if (log) s.addEntry({ role, text, label: extra.label });
  s.setSubtitle({ role, text, label: extra.label });
  s.setSpeaking(role);
  await wait(450);
  const caseId = s.caseId;
  await speak(text, profileForRole(role, extra.gender), {
    prerecorded: extra.lineId && caseId ? { caseId, lineId: extra.lineId } : undefined,
  });
  S().setSpeaking(null);
}

/** "O'ylash" pauzasi: raqib nutqingizni tahlil qilayotgandek ko'rinadi. */
async function think(id: number, who: Role, text: string, min = 1100, max = 2000) {
  S().setPhase("thinking");
  S().setActiveSpeaker(who);
  S().setStatusText(text);
  await wait(min + Math.random() * (max - min));
  alive(id);
  S().setStatusText(null);
}

/** O'yinchi yoki AI dalil taqdim etadi: ekranda karta chiqadi va bayonnomaga yoziladi. */
export function presentExhibit(id: string, side: Side): void {
  const c = getCase(S().caseId);
  const ex = c?.evidence.find((e) => e.id === id);
  if (!ex || S().presentedExhibits.includes(id)) return;
  S().showExhibit(id, side);
  S().addEntry({ role: side, text: `${ex.title} — ${ex.detail}`, label: "Dalil taqdim etildi" });
  setTimeout(() => {
    if (S().exhibitShown?.id === id) useCourtStore.setState({ exhibitShown: null });
  }, 4500);
}

/* ================================================================== */
/*  1. SSENARIY REJIMI (oldindan yozilgan sudya va raqib)               */
/* ================================================================== */

type ScriptFile = { caseId: string; lines: Record<string, { voice: string; text: string }> };
const SCRIPTS: Record<string, ScriptFile> = { telefon: telefonScript, "qarz-nizosi": qarzScript };

const VOICE_ROLE: Record<string, { role: Role; gender?: "m" | "f"; label?: string }> = {
  judge: { role: "judge" },
  clerk: { role: "clerk" },
  lawyer: { role: "defendant" },
  bobur: { role: "witness", gender: "m", label: "Bobur Rahimov" },
  manuel: { role: "witness", gender: "m", label: "Manuel Karimov" },
  malika: { role: "witness", gender: "f", label: "Malika Yusupova" },
  otabek: { role: "witness", gender: "m", label: "Otabek Rahimov" },
  jamshid: { role: "witness", gender: "m", label: "Jamshid Alimov" },
  narrator: { role: "clerk" },
};

/** Ssenariydagi gapni oldindan yozilgan ovoz bilan aytish. */
async function line(id: number, lineId: string, log = true) {
  const sc = SCRIPTS[S().caseId ?? ""];
  const l = sc?.lines[lineId];
  if (!l) return;
  const v = VOICE_ROLE[l.voice] ?? { role: "judge" };
  await say(v.role, l.text, log, { lineId, gender: v.gender, label: v.label });
  alive(id);
}

const hasLine = (lineId: string) => Boolean(SCRIPTS[S().caseId ?? ""]?.lines[lineId]);

let ackIndex = 0;
const nextAck = () => `ack_${(ackIndex++ % 4) + 1}`;

/** Ssenariy rejimida o'yinchi nutqi: yoziladi, "tahlil qilinadi", sudya qayd etadi. */
async function scriptedSpeech(id: number, side: Side, stage: StageId, seconds: number, opponentThinks: boolean) {
  S().setActiveSpeaker(side);
  S().setPosture([side], "stand");
  await wait(500);
  alive(id);
  const input = await humanAction(side, stage, "speech", seconds);
  alive(id);
  const { entryId, audio } = recordHuman(side, input, "speech");
  transcribeInBackground(entryId, audio);
  S().setPosture([side], "sit");
  if (input.timedOut && !input.text && !input.recording) {
    await line(id, "judge_timeup", false);
    return;
  }
  if (opponentThinks) await think(id, otherSide(side), "Raqib advokat nutqingizni tahlil qilmoqda…");
  else await think(id, "judge", "Sud nutqingizni tahlil qilmoqda…", 700, 1200);
  await line(id, nextAck(), false);
}

/** AI (ssenariy) nutqi: turadi, ixtiyoriy dalil taqdim etadi, oldindan yozilgan gapni aytadi. */
async function scriptedAi(id: number, side: Side, lineId: string, exhibit?: string) {
  S().setActiveSpeaker(side);
  S().setPosture([side], "stand");
  await wait(600);
  alive(id);
  if (exhibit) {
    presentExhibit(exhibit, side);
    await wait(1200);
    alive(id);
  }
  await line(id, lineId);
  S().setPosture([side], "sit");
}

/** Guvoh minbarga yurib keladi. */
async function bringWitness(id: number, w: Witness) {
  S().setPhase("ceremony");
  S().setActiveSpeaker("wide", 1.4);
  S().callWitness(w.id);
  await wait(WITNESS_WALK_MS);
  alive(id);
  S().setActiveSpeaker("witness");
}

/** Odam guvohga savol beradi → guvoh oldindan yozilgan javoblarni ketma-ket aytadi. */
async function scriptedQuestions(id: number, w: Witness, asker: Side, answers: string[], kind: "question" | "cross") {
  S().setPosture([asker], "stand");
  for (let i = 0; i < answers.length; i++) {
    S().setActiveSpeaker(asker);
    const input = await humanAction(asker, "evidence", kind, QUESTION_SECONDS, { index: i + 1, total: answers.length });
    alive(id);
    if (input.done || (!input.text && !input.recording)) break;
    const { entryId, audio } = recordHuman(asker, input, "question");
    transcribeInBackground(entryId, audio);
    await think(id, "witness", `${w.name} javob bermoqda…`, 700, 1300);
    await line(id, answers[i]);
  }
  S().setPosture([asker], "sit");
}

async function scriptedWitnessFor(id: number, side: Side, aiMode: boolean) {
  const c = requireCase();
  const list = c.witnesses?.filter((w) => w.side === side) ?? [];
  if (!list.length) return;

  let w: Witness | undefined;
  if (side === "plaintiff" || !aiMode) {
    await line(id, side === "plaintiff" ? "judge_evidence" : "judge_def_witness", false);
    S().setActiveSpeaker(side);
    const input = await humanAction(side, "evidence", "callWitness", CALL_WITNESS_SECONDS);
    alive(id);
    w = getWitness(c, input.witnessId ?? null);
  } else {
    await line(id, "judge_def_witness", false);
    await scriptedAi(id, side, "def_call_malika");
    w = list[0];
  }
  if (!w) {
    await line(id, "judge_nowitness", false);
    return;
  }

  await bringWitness(id, w);
  await line(id, `oath_${w.id}`, false);

  const direct = [1, 2, 3].map((n) => `${w!.id}_d${n}`).filter(hasLine);
  if (aiMode && side === "defendant") {
    // AI o'z guvohini so'roq qiladi
    for (let i = 0; i < 2; i++) {
      await scriptedAi(id, side, `def_q_${w.id}${i + 1}`);
      await line(id, direct[i]);
    }
  } else {
    await scriptedQuestions(id, w, side, direct, "question");
  }

  // Qarshi so'roq
  const other = otherSide(side);
  await line(id, other === "plaintiff" ? "judge_cross_p" : "judge_cross_d", false);
  if (aiMode && other === "defendant") {
    await scriptedAi(id, other, `def_cross_${w.id}`);
    await line(id, `${w.id}_c1`);
  } else {
    await scriptedQuestions(id, w, other, [`${w.id}_c1`], "cross");
  }

  await line(id, "judge_dismiss", false);
  S().callWitness(null);
  await wait(600);
}

async function runScripted(id: number) {
  const ai = S().mode === "ai";
  const P: Side = "plaintiff";
  const D: Side = "defendant";

  // Ochilish
  S().setPosture(["clerk"], "stand");
  await wait(900);
  alive(id);
  S().setPosture(["plaintiff", "defendant", "audience"], "stand");
  await line(id, "clerk_rise");
  S().setActiveSpeaker("wide", 1.6);
  S().startJudgeEntrance();
  await wait(JUDGE_WALK_MS);
  alive(id);
  S().setActiveSpeaker("judge");
  await wait(700);
  await line(id, "judge_sit");
  S().setPosture(["plaintiff", "defendant", "audience", "clerk"], "sit");
  await wait(900);
  alive(id);
  await line(id, "judge_open");
  await line(id, "judge_attendance");
  await line(id, "judge_rights");

  // Tushuntirishlar
  S().setStage("statements");
  await line(id, "judge_statements_p", false);
  await scriptedSpeech(id, P, "statements", 90, ai);
  await line(id, "judge_statements_d", false);
  if (ai) await scriptedAi(id, D, "def_statement", "rad");
  else await scriptedSpeech(id, D, "statements", 90, false);

  // Dalillar va guvohlar
  S().setStage("evidence");
  await scriptedWitnessFor(id, P, ai);
  await scriptedWitnessFor(id, D, ai);

  // Muhokama
  S().setStage("debate");
  await line(id, "judge_debate_p", false);
  await scriptedSpeech(id, P, "debate", 60, ai);
  await line(id, "judge_debate_d", false);
  if (ai) await scriptedAi(id, D, "def_debate", "talon");
  else await scriptedSpeech(id, D, "debate", 60, false);

  // Yakuniy so'z
  S().setStage("closing");
  await line(id, "judge_closing_p", false);
  await scriptedSpeech(id, P, "closing", 45, ai);
  await line(id, "judge_closing_d", false);
  if (ai) await scriptedAi(id, D, "def_closing");
  else await scriptedSpeech(id, D, "closing", 45, false);

  await deliverScripted(id);
}

/** Ballga qarab g'olib aniqlanadi, sudya oldindan yozilgan mos hukmni o'qiydi. */
async function deliverScripted(id: number) {
  const c = requireCase();
  S().setStage("decision");
  S().setTurn(null);
  await line(id, "judge_retire", false);
  S().setPhase("deliberation");
  S().setStatusText("Sud maslahatxonada — nutqlaringiz baholanmoqda…");
  S().setActiveSpeaker("wide", 2);
  S().setPosture(["judge"], "stand");
  await wait(1200);
  useCourtStore.setState({ judgePresent: false });

  const started = Date.now();
  const verdict = await buildEvaluatedVerdict(c);
  await wait(Math.max(0, 4500 - (Date.now() - started)));
  alive(id);

  useCourtStore.setState({ judgePresent: true, judgeEnterAt: null });
  S().setStatusText(null);
  S().setPosture(["clerk"], "stand");
  await line(id, "clerk_rise2", false);
  S().setPosture(["plaintiff", "defendant", "audience"], "stand");
  S().setActiveSpeaker("judge");
  await line(id, verdict.winner === "plaintiff" ? "verdict_p" : "verdict_d");
  await line(id, "judge_close", false);
  finish(c, verdict);
}

/** Baholash: Gemini (aniq) yoki zaxira evristika. */
async function buildEvaluatedVerdict(c: CourtCase): Promise<Verdict> {
  const { mode, playerSide, presentedExhibits } = S();
  const sides: Side[] = mode === "friend" ? ["plaintiff", "defendant"] : [playerSide];
  // fondagi transkripsiyalar tugashiga ozgina vaqt
  await wait(1500);
  let evaluations: Partial<Record<Side, Evaluation>> = {};
  try {
    if (!hasGeminiKey()) throw new Error("demo");
    evaluations = await evaluatePerformance({ courtCase: c, history: S().transcript, sides });
  } catch (err) {
    if ((err as Error).message !== "demo") console.error(err);
  }
  for (const s of sides) evaluations[s] ??= heuristicEvaluation(c, S().transcript, s, presentedExhibits);

  let winner: Side;
  if (mode === "friend") winner = (evaluations.plaintiff?.total ?? 0) >= (evaluations.defendant?.total ?? 0) ? "plaintiff" : "defendant";
  else winner = (evaluations[playerSide]?.total ?? 0) >= PASS_POINTS ? playerSide : otherSide(playerSide);

  const sc = SCRIPTS[c.id];
  const toRole = (e?: Evaluation) => {
    const g = (cid: string) => Math.round(((e?.criteria.find((x) => x.id === cid)?.score ?? 0) / 20) * 10);
    return { argumentation: g("logic"), legalBasis: g("legal"), persuasion: g("delivery") };
  };
  const main = evaluations[mode === "friend" ? winner : playerSide];
  return {
    winner,
    summary:
      sc?.lines[winner === "plaintiff" ? "verdict_p" : "verdict_d"]?.text ??
      (winner === "plaintiff" ? "Da'vo qanoatlantirilsin." : "Da'vo rad etilsin."),
    reasoning: main?.summary ?? "",
    scores: { plaintiff: toRole(evaluations.plaintiff), defendant: toRole(evaluations.defendant) },
    advice: main?.improvements ?? [],
    evaluations,
  };
}

function finish(c: CourtCase, verdict: Verdict) {
  S().setPosture(["plaintiff", "defendant", "audience", "clerk", "judge"], "sit");
  S().setVerdict(verdict);
  const { mode, playerSide } = S();
  if (mode === "friend" || verdict.winner === playerSide) S().markPassed(c.id);
  const ev = verdict.evaluations?.[playerSide];
  if (ev) S().saveBest(c.id, ev.total);
  S().setPhase("finished");
  S().setActiveSpeaker("wide", 2.5);
  void wait(1200).then(() => S().setScreen("result"));
}

/* ================================================================== */
/*  2. AI REJIMI (Gemini real vaqtda javob beradi) — 2- va 3-ishlar     */
/* ================================================================== */

let pendingAudio: { entryId: string; audio: AudioInput } | null = null;
let aiTurnCount = 0;

async function humanSpeech(id: number, side: Side, stage: StageId, seconds: number, nextIsAI: boolean) {
  const input = await humanAction(side, stage, "speech", seconds);
  alive(id);
  S().setPhase("thinking");
  const { entryId, audio } = recordHuman(side, input, "speech");
  if (audio) {
    // Keyingi navbat AI bo'lsa — transkripsiya va javob bitta so'rovda (tezroq)
    if (nextIsAI && hasGeminiKey()) pendingAudio = { entryId, audio };
    else transcribeInBackground(entryId, audio);
  }
  if (input.timedOut) await say("judge", LINES.timeUp, false);
}

async function aiSpeech(id: number, side: Side, stage: StageId, seconds: number) {
  const c = requireCase();
  S().setPhase("thinking");
  S().setActiveSpeaker(side);
  S().setStatusText("Advokat javob tayyorlamoqda…");

  if (stage === "statements" || stage === "debate") {
    const ex = c.evidence.find((e) => (e.side === side || e.side === "both") && !S().presentedExhibits.includes(e.id));
    if (ex) presentExhibit(ex.id, side);
  }

  let speech: string;
  try {
    if (!hasGeminiKey()) throw new Error("demo");
    const out = await lawyerSpeech({ courtCase: c, side, stage, seconds, history: S().transcript, opponentAudio: pendingAudio?.audio });
    if (pendingAudio && out.opponentTranscript) S().updateEntry(pendingAudio.entryId, out.opponentTranscript);
    speech = out.speech;
  } catch (err) {
    if ((err as Error).message !== "demo") {
      console.error(err);
      S().setError("AI javob bera olmadi — demo javob ishlatildi.");
    }
    await wait(900);
    const pool = c.mockReplies[side];
    speech = pool[aiTurnCount % pool.length];
  }
  pendingAudio = null;
  aiTurnCount++;
  alive(id);
  await say(side, speech);
}

async function doSpeech(id: number, side: Side, stage: StageId, seconds: number, next: Side | null) {
  S().setActiveSpeaker(side);
  S().setPosture([side], "stand");
  await wait(700);
  alive(id);
  if (isHumanSide(side)) await humanSpeech(id, side, stage, seconds, next !== null && !isHumanSide(next));
  else await aiSpeech(id, side, stage, seconds);
  alive(id);
  S().setPosture([side], "sit");
  await wait(500);
}

const MOCK_QUESTIONS: Record<"question" | "cross", string[]> = {
  question: [
    "Iltimos, sudga o'zingizni tanishtiring va bu ishga qanday aloqangiz borligini ayting.",
    "Siz aynan nimani ko'rdingiz yoki aniqladingiz?",
    "Bunga qanchalik ishonchingiz komil?",
  ],
  cross: ["Siz bu ishning natijasidan manfaatdor emasmisiz?"],
};

async function examine(id: number, w: Witness, asker: Side, count: number, kind: "question" | "cross") {
  const c = requireCase();
  S().setPosture([asker], "stand");
  for (let i = 0; i < count; i++) {
    S().setActiveSpeaker(asker);
    let question = "";
    let entryId: string | null = null;
    let audio: AudioInput | undefined;

    if (isHumanSide(asker)) {
      const input = await humanAction(asker, "evidence", kind, QUESTION_SECONDS, { index: i + 1, total: count });
      alive(id);
      if (input.done || (!input.text && !input.recording)) break;
      const rec = recordHuman(asker, input, "question");
      entryId = rec.entryId;
      audio = rec.audio;
      question = input.text ?? input.recording?.liveTranscript ?? "";
    } else {
      S().setPhase("thinking");
      try {
        if (!hasGeminiKey()) throw new Error("demo");
        question = await lawyerQuestion({ courtCase: c, side: asker, witness: w, history: S().transcript });
      } catch {
        await wait(700);
        question = MOCK_QUESTIONS[kind][i % MOCK_QUESTIONS[kind].length];
      }
      alive(id);
      await say(asker, question);
    }

    alive(id);
    S().setPhase("thinking");
    S().setActiveSpeaker("witness");
    let answer: string;
    try {
      if (!hasGeminiKey()) throw new Error("demo");
      const out = await witnessAnswer({ courtCase: c, witness: w, history: S().transcript, askedBy: asker, question: audio ? undefined : question, audio });
      if (entryId && out.question) S().updateEntry(entryId, out.question);
      answer = out.answer;
    } catch (err) {
      if ((err as Error).message !== "demo") console.error(err);
      await wait(600);
      const k = kind === "cross" ? w.mockAnswers.length - 1 : i;
      answer = w.mockAnswers[k % w.mockAnswers.length];
    }
    alive(id);
    await say("witness", answer, true, { gender: w.gender, label: w.name });
    alive(id);
  }
  S().setPosture([asker], "sit");
}

async function witnessPhase(id: number, side: Side) {
  const c = requireCase();
  const list = c.witnesses?.filter((w) => w.side === side) ?? [];
  if (!list.length) return;
  await say("judge", LINES.callWitness(side), false);
  alive(id);
  let witnessId: string | null;
  if (isHumanSide(side)) {
    S().setActiveSpeaker(side);
    const input = await humanAction(side, "evidence", "callWitness", CALL_WITNESS_SECONDS);
    alive(id);
    witnessId = input.witnessId ?? null;
  } else witnessId = list[0].id;
  const w = getWitness(c, witnessId);
  if (!w) {
    await say("judge", LINES.noWitness, false);
    return;
  }
  await bringWitness(id, w);
  await say("judge", LINES.witnessOath(w.name));
  alive(id);
  await examine(id, w, side, DIRECT_QUESTIONS, "question");
  const other = otherSide(side);
  await say("judge", LINES.crossExam(other), false);
  alive(id);
  await examine(id, w, other, CROSS_QUESTIONS, "cross");
  await say("judge", LINES.witnessDismissed, false);
  alive(id);
  S().callWitness(null);
  await wait(600);
}

async function runAiDriven(id: number, c: CourtCase) {
  S().setPosture(["clerk"], "stand");
  await wait(900);
  alive(id);
  S().setPosture(["plaintiff", "defendant", "audience"], "stand");
  await say("clerk", LINES.allRise);
  alive(id);
  S().setActiveSpeaker("wide", 1.6);
  S().startJudgeEntrance();
  await wait(JUDGE_WALK_MS);
  alive(id);
  S().setActiveSpeaker("judge");
  await wait(900);
  await say("judge", LINES.sitDown);
  S().setPosture(["plaintiff", "defendant", "audience", "clerk"], "sit");
  await wait(1200);
  alive(id);
  await say("judge", `${c.judgeOpening} Ish raqami: ${c.number}.`);
  alive(id);
  await say("judge", LINES.rights);
  alive(id);

  for (const st of STAGES) {
    if (!st.order) continue;
    if (st.id === "evidence" && !c.witnesses?.length) continue;
    S().setStage(st.id);
    await say("judge", LINES.stageIntro[st.id]);
    alive(id);
    if (st.id === "evidence") {
      for (const side of st.order) await witnessPhase(id, side);
      continue;
    }
    if (!st.seconds) continue;
    for (let i = 0; i < st.order.length; i++) {
      const side = st.order[i];
      const next = st.order[i + 1] ?? null;
      await say("judge", LINES.giveFloor(side, st.seconds, st.id !== "statements" && i > 0), false);
      alive(id);
      await doSpeech(id, side, st.id, st.seconds, next);
    }
  }
  await deliverAi(id);
}

async function deliverAi(id: number): Promise<void> {
  const c = requireCase();
  S().setStage("decision");
  await say("judge", LINES.retire);
  alive(id);
  S().setPhase("deliberation");
  S().setStatusText("Sud maslahatxonada — qaror tayyorlanmoqda…");
  S().setActiveSpeaker("wide", 2);
  S().setPosture(["judge"], "stand");
  await wait(1200);
  useCourtStore.setState({ judgePresent: false });

  const started = Date.now();
  // Ball asosida baholash (Gemini yoki zaxira), so'ng Gemini sudya matni bilan boyitiladi
  const verdict = await buildEvaluatedVerdict(c);
  try {
    if (hasGeminiKey()) {
      const { mode, playerSide } = S();
      const v = await judgeVerdict({ courtCase: c, history: S().transcript, studentSides: mode === "friend" ? ["plaintiff", "defendant"] : [playerSide] });
      if (v.winner === verdict.winner) {
        verdict.summary = v.summary;
        verdict.reasoning = v.reasoning || verdict.reasoning;
      }
    }
  } catch (err) {
    console.error(err);
  }
  await wait(Math.max(0, 4500 - (Date.now() - started)));
  alive(id);

  useCourtStore.setState({ judgePresent: true, judgeEnterAt: null });
  S().setStatusText(null);
  S().setPosture(["clerk"], "stand");
  await say("clerk", LINES.verdictRise, false);
  S().setPosture(["plaintiff", "defendant", "audience"], "stand");
  alive(id);
  S().setActiveSpeaker("judge");
  await say("judge", LINES.verdictPrefix + verdict.summary);
  alive(id);
  await say("judge", LINES.closingSession, false);
  finish(c, verdict);
}

/* ================================================================== */
/*  Boshqaruv                                                           */
/* ================================================================== */

/** Ssenariy gaplarini oldindan yuklab qo'yish (tayyorgarlik paytida). */
export function prefetchCeremony(): void {
  const c = getCase(S().caseId);
  const sc = c && SCRIPTS[c.id];
  if (sc) preloadPrerecorded(c.id, Object.keys(sc.lines).filter((k) => !k.startsWith("test_")));
}

/** Ssenariy (oldindan yozilgan) rejim: faqat o'yinchi da'vogar bo'lsa yoki do'st rejimida. */
export const isScripted = (caseId: string | null) => {
  if (!caseId || !getCase(caseId)?.scripted || !SCRIPTS[caseId]) return false;
  const { mode, playerSide } = S();
  return mode === "friend" || playerSide === "plaintiff";
};

export async function runTrial(): Promise<void> {
  const id = ++runId;
  pendingAudio = null;
  aiTurnCount = 0;
  ackIndex = 0;
  unlockAudio();
  const c = requireCase();
  const s = S();
  s.resetTrial();
  s.setScreen("trial");
  s.setPhase("ceremony");
  s.setStage("opening");
  useCourtStore.setState({ judgePresent: false, judgeEnterAt: null });

  try {
    // Zal shakllanadi: kamera yuqoridan tushadi
    s.setActiveSpeaker("entrance", 0.01);
    await wait(300);
    S().setActiveSpeaker("wide", 4);
    await wait(4200);
    alive(id);
    if (isScripted(c.id)) await runScripted(id);
    else await runAiDriven(id, c);
  } catch (err) {
    if (!(err instanceof Aborted)) {
      console.error(err);
      S().setError("Kutilmagan xato yuz berdi.");
    }
  }
}

/** Hukm so'rash: qolgan bosqichlarni o'tkazib yuborib, darhol qarorga o'tadi. */
export function skipToVerdict(): void {
  const id = ++runId;
  resolveHuman = null;
  skipCurrent();
  S().setTurn(null);
  S().setSpeaking(null);
  S().callWitness(null);
  S().setPosture(["plaintiff", "defendant"], "sit");
  const run = isScripted(S().caseId) ? deliverScripted(id) : deliverAi(id);
  void run.catch((err) => {
    if (!(err instanceof Aborted)) console.error(err);
  });
}

/** Hamma narsani to'xtatish: ssenariy, ovoz, hikoyachi, kutishlar. */
export function abortTrial(): void {
  runId++;
  resolveHuman = null;
  narrationToken++;
  skipCurrent();
}

/** Chiqish: mustaqil rejimda bosh menyuga, LexCourt ichida — tashqi sahifaga. */
export function exitTrial(): void {
  abortTrial();
  const embed = getEmbed();
  if (embed) {
    embed.onExit();
    return;
  }
  S().resetAll();
}

/** LexCourt ichida: natijani tashqi ilovaga topshirish (XP, nishonlar, Result sahifasi). */
export function submitResult(): void {
  const embed = getEmbed();
  const v = S().verdict;
  if (!embed || !v) return;
  abortTrial();
  embed.onFinish(v);
}

export function playAgain(): void {
  runId++;
  skipCurrent();
  S().resetTrial();
  S().setScreen(getEmbed() || isScripted(S().caseId) ? "prep" : "side");
}

/** Keyingi (ochilgan) ishga o'tish. */
export function goToCase(caseId: string): void {
  runId++;
  skipCurrent();
  S().resetTrial();
  S().setCaseId(caseId);
  S().setScreen("briefing");
}

/* ------------------------------------------------------------------ */
/*  Hikoyachi (tushuntirish ekrani)                                     */
/* ------------------------------------------------------------------ */

let narrationToken = 0;

/** Ish hikoyasini hikoyachi ovozida ketma-ket o'qiydi. onLine(-1) — tugadi. */
export async function narrate(caseId: string, lineIds: string[], onLine?: (i: number) => void): Promise<void> {
  const sc = SCRIPTS[caseId];
  if (!sc) return;
  unlockAudio();
  const my = ++narrationToken;
  for (let i = 0; i < lineIds.length; i++) {
    if (my !== narrationToken) return;
    onLine?.(i);
    const l = sc.lines[lineIds[i]];
    if (l) await speak(l.text, "narrator", { prerecorded: { caseId, lineId: lineIds[i] } });
  }
  if (my === narrationToken) onLine?.(-1);
}

export function stopNarration(): void {
  narrationToken++;
  stopSpeaking();
}
