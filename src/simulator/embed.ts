import type { OpponentMode, Side, Verdict } from "./types";

/**
 * Simulyator boshqa ilova (LexCourt) ichida ishlaganda: tanlovlar tashqaridan keladi,
 * chiqish va natija tashqi ilovaga qaytariladi.
 */
export interface EmbedConfig {
  caseId: string;
  side: Side;
  mode: OpponentMode;
  playerName?: string;
  onExit: () => void;
  onFinish: (verdict: Verdict) => void;
}

let current: EmbedConfig | null = null;

export const setEmbed = (cfg: EmbedConfig | null) => (current = cfg);
export const getEmbed = () => current;
export const isEmbedded = () => current !== null;
