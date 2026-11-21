import * as THREE from "three";

/**
 * Avatar tanasining har kadrdagi holati. Kontroller (Avatar.tsx) hisoblaydi,
 * tana (ProceduralBody / GlbBody) shunga qarab suyaklarni buradi.
 */
export interface Motion {
  t: number;
  /** 0 = tik turish, 1 = o'tirish */
  sit: number;
  /** 0..1 ovoz balandligi (og'iz) */
  speak: number;
  /** 0..1 imo-ishora kuchi */
  gesture: number;
  /** bosh burilishi (radian, mahalliy) */
  yaw: number;
  pitch: number;
  /** 0..1 yurish amplitudasi va fazasi */
  walk: number;
  walkPhase: number;
  blink: boolean;
}

export const newMotion = (): Motion => ({
  t: 0,
  sit: 1,
  speak: 0,
  gesture: 0,
  yaw: 0,
  pitch: 0,
  walk: 0,
  walkPhase: 0,
  blink: false,
});

/** Tik turgan odamning son bo'g'imi balandligi va o'tirganda pasayish miqdori. */
export const HIP_HEIGHT = 0.92;
export const SIT_DROP = 0.42;

export const damp = THREE.MathUtils.damp;
