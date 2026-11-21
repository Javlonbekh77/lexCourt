import type { AvatarLook } from "../scenes/avatars/ProceduralBody";
import type { Role } from "../types";

/** Realistik (skan qilingan) avatar: Renderpeople FBX yoki istalgan GLB. */
export interface RealAvatar {
  url: string;
  map?: string;
  normal?: string;
  /** Normallashtirilgan bo'y (metr) */
  height: number;
  /** Sudya mantiyasi */
  robe?: boolean;
}

const ERIC = "rp_eric_rigged_001";
const CARLA = "rp_carla_rigged_001";
const CLAUDIA = "rp_claudia_rigged_002";

const rp = (id: string, height: number, low = false): RealAvatar => ({
  url: `/avatars/${id}/${id}${low ? "_low" : ""}.fbx`,
  map: `/avatars/${id}/${id}_dif.jpg`,
  normal: low ? undefined : `/avatars/${id}/${id}_norm.jpg`,
  height,
});

export type CastKey = Exclude<Role, "witness"> | "defendantFriend";

/** Kim qaysi skan qilingan odam bilan o'ynaydi. null — protsedural figura. */
export const ROLE_AVATAR: Record<CastKey, RealAvatar | null> = {
  judge: { ...rp(ERIC, 1.8), robe: true },
  clerk: rp(ERIC, 1.8, true),
  plaintiff: rp(CLAUDIA, 1.68),
  defendant: rp(CARLA, 1.7),
  defendantFriend: rp(ERIC, 1.8),
};

/** Guvohlar (Renderpeople animated to'plami). Kalit — Witness.avatar */
const anim = (id: string, height: number): RealAvatar => ({
  url: `/avatars/${id}/${id}.fbx`,
  map: `/avatars/${id}/${id}_dif.jpg`,
  normal: `/avatars/${id}/${id}_norm.jpg`,
  height,
});

export const WITNESS_AVATARS: Record<string, RealAvatar> = {
  nathan: anim("rp_nathan_animated_003", 1.8),
  manuel: anim("rp_manuel_animated_001", 1.78),
  sophia: anim("rp_sophia_animated_003", 1.68),
};

/** Tomoshabinlar — yengil (low-poly) nusxalar. */
export const AUDIENCE_AVATARS: RealAvatar[] = [rp(CARLA, 1.7, true), rp(CLAUDIA, 1.68, true), rp(ERIC, 1.8, true)];

/** Real modellar yuklanmaguncha / bo'lmasa ishlatiladigan protsedural ko'rinishlar. */
export const LOOKS: Record<CastKey, AvatarLook> = {
  judge: { skin: "#d9a982", hair: "#bdbab4", suit: "#141418", shirt: "#f5f3ee", tie: "#f5f3ee", robe: true, glasses: true, bald: true },
  clerk: { skin: "#e8bc98", hair: "#1c120c", suit: "#3b3f4a", shirt: "#f4f1ea", tie: "#3b3f4a", pants: "#2a2d35", longHair: true },
  plaintiff: { skin: "#e3b48f", hair: "#2a1a10", suit: "#1f2d4a", shirt: "#f2f2f2", tie: "#7a1f2b", pants: "#1a2640" },
  defendant: { skin: "#cf9f7c", hair: "#121212", suit: "#2b2d33", shirt: "#e9edf2", tie: "#0f3a4a", glow: "#22d3ee" },
  defendantFriend: { skin: "#d8a47e", hair: "#3b2416", suit: "#3a2f2a", shirt: "#f4efe6", tie: "#2f4a3f", longHair: true },
};

const SKINS = ["#e8bc98", "#d9a982", "#c99372", "#b98160", "#e3b48f"];
const HAIRS = ["#1c120c", "#2a1a10", "#3b2416", "#5a4030", "#8a8580", "#121212"];
const CLOTHES = ["#3a3f4b", "#5a4a3a", "#2f4a3f", "#6b2f2f", "#44506a", "#7a6a55", "#2b2b30"];

export function audienceLook(seed: number): AvatarLook {
  const pick = <T,>(arr: T[], k: number) => arr[(seed * 7 + k * 3) % arr.length];
  const c = pick(CLOTHES, 1);
  return {
    skin: pick(SKINS, 0),
    hair: pick(HAIRS, 2),
    suit: c,
    pants: "#2a2a2e",
    shirt: seed % 3 === 0 ? "#f1ede4" : c,
    tie: c,
    longHair: seed % 2 === 1,
    bald: seed % 5 === 4,
  };
}
