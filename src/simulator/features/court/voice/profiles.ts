import type { Role } from "../../../types";

/** Ovoz profili: har bir provayder uchun o'z sozlamasi. */
export interface VoiceProfile {
  id: VoiceProfileId;
  label: string;
  gemini: { voice: string; style: string };
  azure: { voice: string; rate: string; pitch: string };
  browser: { rate: number; pitch: number };
}

export type VoiceProfileId = "judge" | "lawyer" | "clerk" | "witness_m" | "witness_f" | "narrator";

export const PROFILES: Record<VoiceProfileId, VoiceProfile> = {
  judge: {
    id: "judge",
    label: "Sudya",
    gemini: { voice: "Charon", style: "Say in Uzbek, calmly, deeply, formally and slowly, like a senior judge" },
    azure: { voice: "uz-UZ-SardorNeural", rate: "-8%", pitch: "-6%" },
    browser: { rate: 0.9, pitch: 0.8 },
  },
  lawyer: {
    id: "lawyer",
    label: "Advokat",
    gemini: { voice: "Kore", style: "Say in Uzbek, confidently and slightly fast, like a sharp trial lawyer" },
    azure: { voice: "uz-UZ-MadinaNeural", rate: "+8%", pitch: "0%" },
    browser: { rate: 1.15, pitch: 1.05 },
  },
  clerk: {
    id: "clerk",
    label: "Kotib",
    gemini: { voice: "Orus", style: "Say in Uzbek, loudly and clearly, like a court clerk announcing" },
    azure: { voice: "uz-UZ-SardorNeural", rate: "0%", pitch: "+4%" },
    browser: { rate: 1.0, pitch: 1.1 },
  },
  witness_m: {
    id: "witness_m",
    label: "Guvoh (erkak)",
    gemini: { voice: "Iapetus", style: "Say in Uzbek, naturally and a bit nervously, like a witness" },
    azure: { voice: "uz-UZ-SardorNeural", rate: "0%", pitch: "+2%" },
    browser: { rate: 1.05, pitch: 1.0 },
  },
  witness_f: {
    id: "witness_f",
    label: "Guvoh (ayol)",
    gemini: { voice: "Leda", style: "Say in Uzbek, naturally and a bit nervously, like a witness" },
    azure: { voice: "uz-UZ-MadinaNeural", rate: "0%", pitch: "0%" },
    browser: { rate: 1.05, pitch: 1.25 },
  },
  narrator: {
    id: "narrator",
    label: "Hikoyachi",
    gemini: { voice: "Algieba", style: "Narrate in Uzbek, warmly and clearly, like a documentary storyteller" },
    azure: { voice: "uz-UZ-SardorNeural", rate: "-4%", pitch: "0%" },
    browser: { rate: 0.98, pitch: 0.95 },
  },
};

/** Roldan profilga: sud ishtirokchilari uchun standart ovozlar. */
export function profileForRole(role: Role, gender?: "m" | "f"): VoiceProfileId {
  if (role === "judge") return "judge";
  if (role === "clerk") return "clerk";
  if (role === "witness") return gender === "f" ? "witness_f" : "witness_m";
  return "lawyer";
}
