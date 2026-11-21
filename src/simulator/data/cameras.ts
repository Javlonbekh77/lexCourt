import type { CameraKey } from "../types";

export interface CameraShot {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}

/** Sahna koordinatalari: sudya -Z tomonda, galereya +Z tomonda. */
export const CAMERA_SHOTS: Record<CameraKey, CameraShot> = {
  entrance: { position: [0, 6.2, 10.6], target: [0, 1.6, -2], fov: 58 },
  wide: { position: [0, 3.6, 10.5], target: [0, 2.2, -6], fov: 50 },
  judge: { position: [0.7, 3.05, -4.2], target: [0, 2.75, -9.2], fov: 38 },
  witness: { position: [2.4, 2.0, -3.0], target: [6.6, 1.8, -4.6], fov: 34 },
  clerk: { position: [0.6, 1.8, -2.6], target: [-1.0, 1.4, -6.4], fov: 40 },
  plaintiff: { position: [-1.1, 1.8, -5.4], target: [-3.2, 1.5, -1.5], fov: 38 },
  defendant: { position: [1.1, 1.8, -5.4], target: [3.2, 1.5, -1.5], fov: 38 },
};

export const CAMERA_LABEL: Record<CameraKey, string> = {
  entrance: "Kirish",
  wide: "Umumiy",
  judge: "Sudya",
  clerk: "Kotib",
  witness: "Guvoh",
  plaintiff: "Da'vogar",
  defendant: "Javobgar",
};
