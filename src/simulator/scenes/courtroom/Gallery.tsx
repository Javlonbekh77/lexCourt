import { getMaterials } from "./materials";
import { Box, PanelGrid } from "./primitives";

const ROWS = [2.0, 3.5, 5.0, 6.5, 8.0];
const BLOCKS = [-4.6, 4.6];
const BLOCK_W = 6.4;

function BenchRow({ x, z, rise }: { x: number; z: number; rise: number }) {
  const m = getMaterials();
  return (
    <group position={[x, rise, z]}>
      {rise > 0 && <Box size={[BLOCK_W + 0.2, rise, 1.5]} position={[0, -rise / 2, 0.15]} material={m.woodDark} />}
      {/* oldingi qatorga tegishli yozuv stoli */}
      <Box size={[BLOCK_W, 0.78, 0.06]} position={[0, 0.39, -0.5]} material={m.wood} />
      <Box size={[BLOCK_W, 0.05, 0.48]} position={[0, 0.84, -0.32]} rotation={[0.12, 0, 0]} material={m.woodTrim} />
      <Box size={[BLOCK_W - 0.1, 0.01, 0.4]} position={[0, 0.87, -0.32]} rotation={[0.12, 0, 0]} material={m.leather} shadow={false} />
      {/* skameyka */}
      <Box size={[BLOCK_W, 0.07, 0.48]} position={[0, 0.46, 0.15]} material={m.leather} />
      <Box size={[BLOCK_W, 0.42, 0.06]} position={[0, 0.22, 0.15]} material={m.woodDark} />
      <Box size={[BLOCK_W, 0.6, 0.07]} position={[0, 0.82, 0.42]} rotation={[-0.12, 0, 0]} material={m.wood} />
      <Box size={[BLOCK_W, 0.06, 0.12]} position={[0, 1.14, 0.46]} material={m.woodTrim} />
      {/* o'ymakor yon tutqichlar */}
      {[-BLOCK_W / 2, BLOCK_W / 2].map((ex) => (
        <group key={ex} position={[ex, 0, 0]}>
          <Box size={[0.08, 0.95, 1.1]} position={[0, 0.48, -0.05]} material={m.wood} />
          <mesh position={[0, 1.0, -0.42]} rotation={[0, Math.PI / 2, 0]} material={m.woodTrim} castShadow>
            <torusGeometry args={[0.13, 0.045, 10, 22, Math.PI * 1.5]} />
          </mesh>
          <mesh position={[0, 0.62, 0.38]} rotation={[0, Math.PI / 2, 0]} material={m.woodTrim} castShadow>
            <torusGeometry args={[0.1, 0.04, 10, 22, Math.PI * 1.5]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Tomoshabinlar qismi va to'siq (bar). */
export function Gallery() {
  const m = getMaterials();
  return (
    <group>
      {/* To'siq: sud maydonini tomoshabinlardan ajratadi */}
      {[-4.6, 4.6].map((x) => (
        <group key={x}>
          <PanelGrid origin={[x - 3.3, 0, 0.75]} width={6.6} height={0.95} cols={6} rows={1} frame={m.wood} inset={m.woodDark} rotationY={0} />
          <Box size={[6.7, 0.08, 0.24]} position={[x, 1.0, 0.78]} material={m.woodTrim} />
        </group>
      ))}
      {ROWS.map((z, i) =>
        BLOCKS.map((x) => <BenchRow key={`${z}-${x}`} x={x} z={z} rise={i * 0.12} />),
      )}
    </group>
  );
}
