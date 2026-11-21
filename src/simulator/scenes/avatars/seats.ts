import type { Role } from "../../types";

type V3 = [number, number, number];

export interface Seat {
  /** Kursi oldidagi turish nuqtasi (oyoq ostidagi pol) */
  position: V3;
  rotationY: number;
  /** Boshqalar shu nuqtaga qarashadi */
  headWorld: V3;
}

/** Asosiy ishtirokchilar joylashuvi. Advokatlar sudyaga qarab turishadi (-Z yo'nalish). */
export const SEATS: Record<Role, Seat> = {
  judge: { position: [0, 1.37, -9.0], rotationY: 0, headWorld: [0, 3.0, -9.0] },
  clerk: { position: [-1.0, 0, -6.45], rotationY: 0, headWorld: [-1.0, 1.25, -6.45] },
  witness: { position: [6.6, 0.3, -4.6], rotationY: -1.22, headWorld: [6.6, 1.95, -4.6] },
  plaintiff: { position: [-3.2, 0, -1.5], rotationY: Math.PI + 0.12, headWorld: [-3.2, 1.7, -1.5] },
  defendant: { position: [3.2, 0, -1.5], rotationY: Math.PI - 0.12, headWorld: [3.2, 1.7, -1.5] },
};

/** Sudyaning eshikdan kursisigacha yo'li. */
export const JUDGE_PATH: V3[] = [
  [5.6, 0.92, -11.4],
  [4.6, 1.37, -10.3],
  [1.2, 1.37, -10.2],
  [0.0, 1.37, -9.0],
];

/** Guvohning galereya o'rtasidan minbargacha yo'li. */
export const WITNESS_PATH: V3[] = [
  [0, 0, 1.4],
  [0, 0, -4.1],
  [5.8, 0, -4.1],
  [6.6, 0.3, -4.6],
];

/** Galereyadagi tomoshabinlar (qator z, blok x, qator balandligi). */
const ROWS = [2.0, 3.5, 5.0, 6.5, 8.0];
export const AUDIENCE: { position: V3; seed: number }[] = [
  [0, -6.8], [0, -3.1], [1, 6.6], [1, 3.2], [2, -5.0], [2, 2.3], [3, -2.2], [3, 5.6], [4, 4.1], [4, -6.2],
].map(([row, x], i) => ({
  position: [x, row * 0.12, ROWS[row] + 0.2] as V3,
  seed: i,
}));
