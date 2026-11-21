import { create } from "zustand";
import type {
  CameraKey,
  OpponentMode,
  Phase,
  Posture,
  PostureKey,
  Role,
  Screen,
  Side,
  StageId,
  TranscriptEntry,
  Turn,
  Verdict,
} from "../types";

interface Subtitle {
  role: Role;
  text: string;
  label?: string;
}

const ALL_SIT: Record<PostureKey, Posture> = {
  judge: "sit",
  clerk: "sit",
  witness: "stand",
  plaintiff: "sit",
  defendant: "sit",
  audience: "sit",
};

interface CourtState {
  // o'yin oldi sozlamalari
  screen: Screen;
  mode: OpponentMode;
  caseId: string | null;
  playerSide: Side;
  notes: Record<Side, string>;

  // sahna
  activeSpeaker: CameraKey;
  cameraDuration: number;
  speaking: Role | null;
  postures: Record<PostureKey, Posture>;
  judgePresent: boolean;
  judgeEnterAt: number | null;
  /** Minbardagi guvoh */
  witnessId: string | null;
  witnessEnterAt: number | null;
  /** Ekranda ko'rsatilayotgan dalil kartasi */
  exhibitShown: { id: string; side: Side } | null;
  presentedExhibits: string[];
  /** Mikrofonga gapirilayotganda Web Speech jonli matni */
  liveCaption: string | null;
  /** Holat satridagi maxsus matn ("Advokat javob tayyorlamoqda…") */
  statusText: string | null;
  debug: boolean;

  /** Yutilgan ishlar (keyingi ishni ochadi) */
  passed: string[];
  /** Har bir ish bo'yicha eng yuqori ball */
  best: Record<string, number>;
  setLiveCaption: (t: string | null) => void;
  setStatusText: (t: string | null) => void;
  saveBest: (caseId: string, points: number) => void;

  // sud jarayoni
  phase: Phase;
  stage: StageId | null;
  turn: Turn | null;
  transcript: TranscriptEntry[];
  subtitle: Subtitle | null;
  verdict: Verdict | null;
  error: string | null;

  setScreen: (s: Screen) => void;
  setMode: (m: OpponentMode) => void;
  setCaseId: (id: string) => void;
  setPlayerSide: (s: Side) => void;
  setNote: (side: Side, text: string) => void;

  setActiveSpeaker: (key: CameraKey, durationSec?: number) => void;
  setSpeaking: (role: Role | null) => void;
  setPosture: (keys: PostureKey[], p: Posture) => void;
  startJudgeEntrance: () => void;
  callWitness: (id: string | null) => void;
  showExhibit: (id: string, side: Side) => void;
  markPassed: (caseId: string) => void;
  unlockAll: () => void;
  toggleDebug: () => void;

  setPhase: (p: Phase) => void;
  setStage: (s: StageId | null) => void;
  setTurn: (t: Turn | null) => void;
  addEntry: (e: Omit<TranscriptEntry, "id" | "ts">) => string;
  updateEntry: (id: string, text: string) => void;
  setSubtitle: (s: Subtitle | null) => void;
  setVerdict: (v: Verdict | null) => void;
  setError: (e: string | null) => void;
  resetTrial: () => void;
  resetAll: () => void;
}

const notesKey = (caseId: string | null, side: Side) => `sud-notes:${caseId}:${side}`;
const loadNote = (caseId: string | null, side: Side): string => {
  try {
    return localStorage.getItem(notesKey(caseId, side)) ?? "";
  } catch {
    return "";
  }
};

const PROGRESS_KEY = "sud-progress";
const loadPassed = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
};
const savePassed = (ids: string[]) => {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(ids));
  } catch {
    /* xotira yopiq */
  }
};

const loadBest = (): Record<string, number> => {
  try {
    return JSON.parse(localStorage.getItem("sud-best") ?? "{}") as Record<string, number>;
  } catch {
    return {};
  }
};

const trialInitial = {
  activeSpeaker: "wide" as CameraKey,
  cameraDuration: 1.2,
  speaking: null,
  postures: ALL_SIT,
  judgePresent: true,
  judgeEnterAt: null,
  witnessId: null,
  witnessEnterAt: null,
  exhibitShown: null,
  presentedExhibits: [],
  liveCaption: null,
  statusText: null,
  phase: "idle" as Phase,
  stage: null,
  turn: null,
  transcript: [],
  subtitle: null,
  verdict: null,
  error: null,
};

export const useCourtStore = create<CourtState>((set, get) => ({
  screen: "mode",
  mode: "ai",
  caseId: null,
  playerSide: "plaintiff",
  notes: { plaintiff: "", defendant: "" },
  debug: false,
  passed: loadPassed(),
  best: loadBest(),
  ...trialInitial,

  setScreen: (screen) => set({ screen }),
  setMode: (mode) => set({ mode }),
  setCaseId: (caseId) =>
    set({ caseId, notes: { plaintiff: loadNote(caseId, "plaintiff"), defendant: loadNote(caseId, "defendant") } }),
  setPlayerSide: (playerSide) => set({ playerSide }),
  setNote: (side, text) => {
    try {
      localStorage.setItem(notesKey(get().caseId, side), text);
    } catch {
      /* brauzer xotirasi yopiq bo'lishi mumkin */
    }
    set((s) => ({ notes: { ...s.notes, [side]: text } }));
  },

  setActiveSpeaker: (activeSpeaker, durationSec = 1.2) => set({ activeSpeaker, cameraDuration: durationSec }),
  setSpeaking: (speaking) => set({ speaking }),
  setPosture: (keys, p) =>
    set((s) => {
      const postures = { ...s.postures };
      keys.forEach((k) => (postures[k] = p));
      return { postures };
    }),
  startJudgeEntrance: () => set({ judgePresent: true, judgeEnterAt: performance.now() }),
  setLiveCaption: (liveCaption) => set({ liveCaption }),
  setStatusText: (statusText) => set({ statusText }),
  saveBest: (caseId, points) =>
    set((s) => {
      if ((s.best[caseId] ?? -1) >= points) return {};
      const best = { ...s.best, [caseId]: points };
      try {
        localStorage.setItem("sud-best", JSON.stringify(best));
      } catch {
        /* */
      }
      return { best };
    }),
  callWitness: (witnessId) => set({ witnessId, witnessEnterAt: witnessId ? performance.now() : null }),
  showExhibit: (id, side) =>
    set((s) => ({
      exhibitShown: { id, side },
      presentedExhibits: s.presentedExhibits.includes(id) ? s.presentedExhibits : [...s.presentedExhibits, id],
    })),
  markPassed: (caseId) =>
    set((s) => {
      if (s.passed.includes(caseId)) return {};
      const passed = [...s.passed, caseId];
      savePassed(passed);
      return { passed };
    }),
  unlockAll: () =>
    set(() => {
      const passed = ["telefon", "ijara", "mehnat"];
      savePassed(passed);
      return { passed };
    }),
  toggleDebug: () => set((s) => ({ debug: !s.debug })),

  setPhase: (phase) => set({ phase }),
  setStage: (stage) => set({ stage }),
  setTurn: (turn) => set({ turn }),
  addEntry: (entry) => {
    const id = crypto.randomUUID();
    set((s) => ({ transcript: [...s.transcript, { ...entry, id, ts: Date.now() }] }));
    return id;
  },
  updateEntry: (id, text) =>
    set((s) => ({ transcript: s.transcript.map((e) => (e.id === id ? { ...e, text } : e)) })),
  setSubtitle: (subtitle) => set({ subtitle }),
  setVerdict: (verdict) => set({ verdict }),
  setError: (error) => set({ error }),
  resetTrial: () => set({ ...trialInitial }),
  resetAll: () => set({ ...trialInitial, screen: "mode", caseId: null }),
}));

export const ROLE_LABEL: Record<Role, string> = {
  judge: "Sudya",
  clerk: "Sud kotibi",
  witness: "Guvoh",
  plaintiff: "Da'vogar vakili",
  defendant: "Javobgar vakili",
};

export const SIDE_LABEL: Record<Side, string> = {
  plaintiff: "Da'vogar",
  defendant: "Javobgar",
};

export const otherSide = (s: Side): Side => (s === "plaintiff" ? "defendant" : "plaintiff");

/** Bu tomonni hozir kim boshqaradi? */
export function isHumanSide(side: Side): boolean {
  const { mode, playerSide } = useCourtStore.getState();
  return mode === "friend" || side === playerSide;
}

/** Ekrandagi nom: "Siz", "AI advokat", "1-o'yinchi" va h.k. */
export function sideOwnerLabel(side: Side): string {
  const { mode, playerSide } = useCourtStore.getState();
  if (mode === "ai") return side === playerSide ? "Siz" : "AI advokat";
  return side === playerSide ? "1-o'yinchi" : "2-o'yinchi";
}
