import type { ReactElement } from "react";
import type * as THREE from "three";

type V3 = [number, number, number];

interface BoxProps {
  size: V3;
  position?: V3;
  rotation?: V3;
  material: THREE.Material;
  shadow?: boolean;
}

/** Soyali oddiy quti. */
export function Box({ size, position, rotation, material, shadow = true }: BoxProps) {
  return (
    <mesh position={position} rotation={rotation} material={material} castShadow={shadow} receiveShadow>
      <boxGeometry args={size} />
    </mesh>
  );
}

interface PanelGridProps {
  /** Panel devorning chap-pastki burchagi */
  origin: V3;
  width: number;
  height: number;
  cols: number;
  rows: number;
  frame: THREE.Material;
  inset: THREE.Material;
  /** Devor qaysi tomonga qaraydi: +Z (0), -X (π/2) va h.k. */
  rotationY?: number;
}

/**
 * Klassik "raised panel" yog'och qoplama: ramka + ichki bo'rtiq panellar.
 */
export function PanelGrid({ origin, width, height, cols, rows, frame, inset, rotationY = 0 }: PanelGridProps) {
  const gap = 0.07;
  const pw = (width - gap * (cols + 1)) / cols;
  const ph = (height - gap * (rows + 1)) / rows;
  const cells: ReactElement[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = gap + c * (pw + gap) + pw / 2;
      const y = gap + r * (ph + gap) + ph / 2;
      cells.push(
        <group key={`${r}-${c}`} position={[x, y, 0.03]}>
          <Box size={[pw, ph, 0.03]} material={inset} shadow={false} />
          <Box size={[pw * 0.72, ph * 0.66, 0.03]} position={[0, 0, 0.025]} material={frame} shadow={false} />
        </group>,
      );
    }
  }
  return (
    <group position={origin} rotation={[0, rotationY, 0]}>
      <Box size={[width, height, 0.05]} position={[width / 2, height / 2, 0]} material={frame} />
      {cells}
      {/* tepa ramka (karniz) */}
      <Box size={[width, 0.09, 0.14]} position={[width / 2, height + 0.04, 0.05]} material={frame} />
    </group>
  );
}

