import type { CourtCase, Evaluation, Side, StageId, TranscriptEntry, Verdict, Witness } from "../types";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
const MODEL = (import.meta.env.VITE_GEMINI_MODEL as string | undefined) || "gemini-2.5-flash";
export const TTS_MODEL =
  (import.meta.env.VITE_GEMINI_TTS_MODEL as string | undefined) || "gemini-2.5-flash-preview-tts";
const BASE = "https://generativelanguage.googleapis.com/v1beta/models";

export const hasGeminiKey = (): boolean => Boolean(API_KEY && API_KEY.trim());

export interface AudioInput {
  base64: string;
  mimeType: string;
}

type Part = { text: string } | { inlineData: { mimeType: string; data: string } };

interface GenerateOptions {
  model?: string;
  system?: string;
  parts: Part[];
  json?: boolean;
  extra?: Record<string, unknown>;
}

export async function callGemini(opts: GenerateOptions): Promise<unknown> {
  if (!hasGeminiKey()) throw new Error("VITE_GEMINI_API_KEY topilmadi");
  const res = await fetch(`${BASE}/${opts.model ?? MODEL}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": API_KEY! },
    body: JSON.stringify({
      ...(opts.system ? { systemInstruction: { parts: [{ text: opts.system }] } } : {}),
      contents: [{ role: "user", parts: opts.parts }],
      generationConfig: {
        temperature: 0.8,
        ...(opts.json ? { responseMimeType: "application/json" } : {}),
        ...(opts.extra ?? {}),
      },
    }),
  });
  if (!res.ok) throw new Error(`Gemini xatosi ${res.status}: ${await res.text()}`);
  return res.json();
}

function firstText(data: unknown): string {
  const d = data as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
  return d.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
}

function parseJson<T>(raw: string): T {
  const cleaned = raw.replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
  return JSON.parse(cleaned) as T;
}

const caseContext = (c: CourtCase): string =>
  [
    `ISH: ${c.title} (${c.category})`,
    `Qisqacha: ${c.summary}`,
    `Faktlar: ${c.facts.join(" | ")}`,
    `Dalillar: ${c.evidence.map((e) => `${e.title} (${e.detail})`).join(" | ")}`,
    `Tegishli qonunlar: ${c.relevantLaw.join(" | ")}`,
    `Da'vogar: ${c.plaintiff.name}. Talab: ${c.plaintiff.claim}`,
    `Javobgar: ${c.defendant.name}. Pozitsiya: ${c.defendant.position}`,
  ].join("\n");

const historyText = (h: TranscriptEntry[]): string =>
  h.map((e) => `${e.role.toUpperCase()}${e.label ? ` (${e.label})` : ""}: ${e.text}`).join("\n") || "(hali hech kim gapirmagan)";

const LANG_RULE =
  "Faqat o'zbek tilida, lotin yozuvida javob ber. Aniq modda raqamlarini o'ylab topma — ishonchsiz bo'lsang qonun nomini ayt.";

const STAGE_TASK: Record<StageId, string> = {
  opening: "",
  evidence: "",
  statements: "TUSHUNTIRISH bosqichi: pozitsiyangizni, asosiy fakt va dalillarni aniq bayon qiling.",
  debate: "SUD MUHOKAMASI: raqibning oxirgi gaplariga to'g'ridan-to'g'ri e'tiroz bildiring, zaif joyiga hujum qiling.",
  closing: "YAKUNIY SO'Z: 2-3 gapda xulosa qiling va sudga aniq talabingizni ayting.",
  decision: "",
};

export interface LawyerTurn {
  /** Agar raqib audiosi yuborilgan bo'lsa — uning matni */
  opponentTranscript: string;
  speech: string;
}

/**
 * AI advokat nutqi. Raqibning oxirgi ovozli nutqi (bo'lsa) shu so'rovning o'zida matnga o'giriladi —
 * bitta so'rov = tezroq javob.
 */
export async function lawyerSpeech(args: {
  courtCase: CourtCase;
  side: Side;
  stage: StageId;
  seconds: number;
  history: TranscriptEntry[];
  opponentAudio?: AudioInput;
}): Promise<LawyerTurn> {
  const me = args.side === "plaintiff" ? "DA'VOGAR" : "JAVOBGAR";
  const words = Math.round(args.seconds * 0.8); // tez va qisqa: 90s → ~70 so'z
  const system = [
    `Sen sud zalidagi tajribali, o'ziga ishonchli va tez gapiradigan ${me} ADVOKATISAN.`,
    "Raqibing — huquqshunoslik talabasi. U bilan qattiq, lekin hurmat bilan bahslash.",
    `Javobing (reply) 4-6 gapdan iborat bo'lsin, ${Math.min(Math.max(words, 45), 80)} so'zdan oshmasin, og'zaki uslubda, "Hurmatli sud!" kabi murojaatlar bilan.`,
    "Faqat ish faktlari va dalillariga tayan, yangi faktlar o'ylab topma.",
    LANG_RULE,
  ].join(" ");

  const parts: Part[] = [
    {
      text: [
        caseContext(args.courtCase),
        `\nOLDINGI MUNOZARA:\n${historyText(args.history)}`,
        `\nVAZIFA: ${STAGE_TASK[args.stage]}`,
        args.opponentAudio
          ? "\nIlova qilingan audio — talabaning (raqibingizning) hozirgi nutqi. Avval uni so'zma-so'z, aniq o'zbek lotin yozuvida yoz (transcript), keyin unga javob ber (reply)."
          : "",
        '\nFAQAT qat\'iy JSON qaytar: {"transcript": "talaba nutqining aniq o\'zbekcha lotin matni", "reply": "raqib advokatning 4-6 gaplik javobi"}',
      ].join("\n"),
    },
  ];
  if (args.opponentAudio)
    parts.push({ inlineData: { mimeType: args.opponentAudio.mimeType, data: args.opponentAudio.base64 } });

  const out = parseJson<{ transcript?: string; reply: string }>(firstText(await callGemini({ system, parts, json: true })));
  return { opponentTranscript: out.transcript ?? "", speech: out.reply };
}

/** Do'st rejimi uchun: faqat audioni matnga o'giradi. */
export async function transcribe(audio: AudioInput): Promise<string> {
  const data = await callGemini({
    parts: [
      { text: "Ushbu audioni so'zma-so'z o'zbek tilida, lotin yozuvida yozib ber. Faqat matnni qaytar." },
      { inlineData: { mimeType: audio.mimeType, data: audio.base64 } },
    ],
  });
  return firstText(data).trim();
}

export async function judgeVerdict(args: {
  courtCase: CourtCase;
  history: TranscriptEntry[];
  studentSides: Side[];
}): Promise<Verdict> {
  const system = [
    "Sen adolatli, xotirjam va tajribali SUDYASAN. Ikki tomon nutqini xolis baholaysan.",
    "Baholashda dalillar, qonunga tayanish, mantiq va ishontirish kuchiga qara.",
    "Har bir mezon 0-10 ball. summary — sud zalida ovoz chiqarib o'qiladigan 2-3 gaplik hukm.",
    "Bo'sh yoki \"vaqt tugadi\" nutqlar uchun ball past bo'lsin.",
    "advice — talaba(lar)ga 3 ta aniq, amaliy maslahat.",
    LANG_RULE,
  ].join(" ");
  const data = await callGemini({
    system,
    json: true,
    parts: [
      {
        text: [
          caseContext(args.courtCase),
          `\nMUNOZARA:\n${historyText(args.history)}`,
          `\nTalaba himoya qilgan tomon(lar): ${args.studentSides.join(", ")}`,
          '\nJSON: {"winner":"plaintiff"|"defendant","summary":string,"reasoning":string,' +
            '"scores":{"plaintiff":{"argumentation":n,"legalBasis":n,"persuasion":n},' +
            '"defendant":{"argumentation":n,"legalBasis":n,"persuasion":n}},"advice":string[]}',
        ].join("\n"),
      },
    ],
  });
  return parseJson<Verdict>(firstText(data));
}

/** Gemini TTS: 24kHz 16-bit mono PCM (base64) qaytaradi. */
export async function synthesizeSpeech(text: string, voiceName: string, style: string): Promise<string> {
  const data = await callGemini({
    model: TTS_MODEL,
    parts: [{ text: `${style}: ${text}` }],
    extra: {
      temperature: 1,
      responseModalities: ["AUDIO"],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } },
    },
  });
  const d = data as { candidates?: { content?: { parts?: { inlineData?: { data?: string } }[] } }[] };
  const b64 = d.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data)?.inlineData?.data;
  if (!b64) throw new Error("TTS audio qaytmadi");
  return b64;
}

/* ------------------------------------------------------------------ */
/*  Guvohlar                                                            */
/* ------------------------------------------------------------------ */

export interface WitnessTurn {
  question: string;
  answer: string;
}

/** Guvoh savolga javob beradi. Savol audio bo'lsa — shu so'rovda matnga o'giriladi. */
export async function witnessAnswer(args: {
  courtCase: CourtCase;
  witness: Witness;
  history: TranscriptEntry[];
  askedBy: Side;
  question?: string;
  audio?: AudioInput;
}): Promise<WitnessTurn> {
  const w = args.witness;
  const friendly = args.askedBy === w.side;
  const system = [
    `Sen sud zalidagi GUVOHSAN: ${w.name}, ${w.title}.`,
    `Sen biladigan narsalar: ${w.statement}`,
    `Sening zaif joylaring (to'g'ridan-to'g'ri so'ralsa, halol tan ol): ${w.weaknesses.join("; ")}`,
    friendly
      ? "Savolni seni chaqirgan tomon beryapti — ishonch bilan, aniq javob ber."
      : "Savolni qarshi tomon beryapti — ehtiyotkor bo'l, lekin yolg'on gapirma.",
    "Javob 1-3 qisqa gap, og'zaki uslubda, birinchi shaxsda. Bilmagan narsangni \"bilmayman\" de, yangi fakt o'ylab topma.",
    LANG_RULE,
  ].join(" ");
  const parts: Part[] = [
    {
      text: [
        caseContext(args.courtCase),
        `\nOLDINGI MUNOZARA:\n${historyText(args.history.slice(-14))}`,
        args.audio
          ? "\nIlova qilingan audio — advokatning savoli. Avval uni so'zma-so'z o'zbek lotinida yoz (question), keyin javob ber."
          : `\nSAVOL: ${args.question}`,
        '\nJSON: {"question": string, "answer": string}',
      ].join("\n"),
    },
  ];
  if (args.audio) parts.push({ inlineData: { mimeType: args.audio.mimeType, data: args.audio.base64 } });
  const out = parseJson<WitnessTurn>(firstText(await callGemini({ system, parts, json: true })));
  return { question: out.question || args.question || "", answer: out.answer };
}

/** AI advokat guvohga savol tuzadi (to'g'ridan-to'g'ri yoki qarshi so'roq). */
export async function lawyerQuestion(args: {
  courtCase: CourtCase;
  side: Side;
  witness: Witness;
  history: TranscriptEntry[];
}): Promise<string> {
  const cross = args.side !== args.witness.side;
  const system = [
    `Sen ${args.side === "plaintiff" ? "DA'VOGAR" : "JAVOBGAR"} advokatisan.`,
    cross
      ? `Bu raqib guvohi. Qarshi so'roq: uning zaif joyini ochadigan bitta qisqa, yopiq savol ber. Zaif joylar: ${args.witness.weaknesses.join("; ")}`
      : "Bu sening guvohing. Sening pozitsiyangni kuchaytiradigan bitta aniq savol ber.",
    "Faqat savolning o'zini qaytar, 1 gap, oldingi savollarni takrorlama.",
    LANG_RULE,
  ].join(" ");
  const data = await callGemini({
    system,
    parts: [
      {
        text: `${caseContext(args.courtCase)}\nGUVOH: ${args.witness.name}, ${args.witness.title}. ${args.witness.statement}\n\nMUNOZARA:\n${historyText(args.history.slice(-14))}`,
      },
    ],
  });
  return firstText(data).trim().replace(/^["']|["']$/g, "");
}

/* ------------------------------------------------------------------ */
/*  Ishtirokchini baholash (ball)                                       */
/* ------------------------------------------------------------------ */

export const CRITERIA = [
  { id: "legal", label: "Huquqiy asos", hint: "qonun, faktlar va isbotlash yukiga tayanish" },
  { id: "logic", label: "Argumentatsiya", hint: "mantiq, izchillik, raqibga javob" },
  { id: "evidence", label: "Dalillardan foydalanish", hint: "hujjatlarni taqdim etish va ularga tayanish" },
  { id: "witness", label: "Guvoh so'rog'i", hint: "savollar sifati, qarshi so'roqda zaif joyni ochish" },
  { id: "delivery", label: "Notiqlik va sud odobi", hint: "aniqlik, ishonch, murojaat odobi, vaqtga rioya" },
] as const;

/** Talaba(lar)ning sud jarayonidagi faoliyatini 100 ballik tizimda baholaydi. */
export async function evaluatePerformance(args: {
  courtCase: CourtCase;
  history: TranscriptEntry[];
  sides: Side[];
}): Promise<Partial<Record<Side, Evaluation>>> {
  const system = [
    "Sen yuridik fakultet o'qituvchisi va tajribali sudyasan. Talabaning sud simulyatsiyasidagi faoliyatini xolis baholaysan.",
    `Har bir mezon 0-20 ball: ${CRITERIA.map((c) => `${c.id} — ${c.label} (${c.hint})`).join("; ")}.`,
    "Faqat talaba (berilgan tomon) gapirgan narsalarni bahola; AI raqib, sudya va guvoh gaplarini baholama.",
    "Bo'sh, juda qisqa yoki \"vaqt tugadi\" nutqlar uchun ball past bo'lsin. Har bir izoh (comment) 1 gap.",
    "strengths va improvements — 2-3 tadan aniq, amaliy band. summary — 2 gaplik umumiy xulosa.",
    LANG_RULE,
  ].join(" ");
  const data = await callGemini({
    system,
    json: true,
    parts: [
      {
        text: [
          caseContext(args.courtCase),
          `\nSUD BAYONNOMASI:\n${historyText(args.history)}`,
          `\nBAHOLANADIGAN TOMON(LAR): ${args.sides.join(", ")}`,
          '\nJSON: {"<side>": {"scores": {"legal": n, "logic": n, "evidence": n, "witness": n, "delivery": n}, "comments": {"legal": s, ...}, "strengths": string[], "improvements": string[], "summary": string}}',
        ].join("\n"),
      },
    ],
  });
  type Raw = Record<string, { scores: Record<string, number>; comments?: Record<string, string>; strengths: string[]; improvements: string[]; summary: string }>;
  const raw = parseJson<Raw>(firstText(data));
  const out: Partial<Record<Side, Evaluation>> = {};
  for (const side of args.sides) {
    const r = raw[side];
    if (!r) continue;
    const criteria = CRITERIA.map((c) => ({
      id: c.id,
      label: c.label,
      max: 20,
      score: Math.max(0, Math.min(20, Math.round(r.scores?.[c.id] ?? 0))),
      comment: r.comments?.[c.id] ?? "",
    }));
    out[side] = {
      criteria,
      total: criteria.reduce((n, c) => n + c.score, 0),
      max: 100,
      strengths: r.strengths ?? [],
      improvements: r.improvements ?? [],
      summary: r.summary ?? "",
    };
  }
  return out;
}
