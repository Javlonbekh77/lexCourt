import { getMaterials } from "./materials";
import { Box, PanelGrid } from "./primitives";

export const ROOM = { minX: -9, maxX: 9, minZ: -12, maxZ: 11, height: 9 };
const W = ROOM.maxX - ROOM.minX;
const D = ROOM.maxZ - ROOM.minZ;
const CZ = (ROOM.maxZ + ROOM.minZ) / 2;

/** Pol, devorlar, ship, pilastrlar va yog'och qoplama. */
export function Architecture() {
  const m = getMaterials();
  const H = ROOM.height;
  const sidePilasters = [-10, -6, -2, 2, 6];

  return (
    <group>
      {/* Pol (gilam) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, CZ]} material={m.carpet} receiveShadow>
        <planeGeometry args={[W, D]} />
      </mesh>
      {/* Ship */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, H, CZ]} material={m.ceiling}>
        <planeGeometry args={[W, D]} />
      </mesh>

      {/* Devorlar */}
      <mesh position={[0, H / 2, ROOM.minZ]} material={m.wall} receiveShadow>
        <planeGeometry args={[W, H]} />
      </mesh>
      <mesh position={[ROOM.minX, H / 2, CZ]} rotation={[0, Math.PI / 2, 0]} material={m.wall} receiveShadow>
        <planeGeometry args={[D, H]} />
      </mesh>
      <mesh position={[ROOM.maxX, H / 2, CZ]} rotation={[0, -Math.PI / 2, 0]} material={m.wall} receiveShadow>
        <planeGeometry args={[D, H]} />
      </mesh>
      <mesh position={[0, H / 2, ROOM.maxZ]} rotation={[0, Math.PI, 0]} material={m.wall}>
        <planeGeometry args={[W, H]} />
      </mesh>

      {/* Orqa devor yuqorisidagi yorug' "fonar" — tabiiy yorug'lik hissi */}
      <Box size={[6.4, 2.6, 0.3]} position={[0, 7.75, ROOM.minZ + 0.02]} material={m.wallLight} shadow={false} />
      <mesh position={[0, 7.85, ROOM.minZ + 0.2]} material={m.window}>
        <planeGeometry args={[5.4, 2.0]} />
      </mesh>
      {[-3.4, 3.4].map((x) => (
        <Box key={x} size={[0.5, 9, 0.45]} position={[x, 4.5, ROOM.minZ + 0.2]} material={m.wallLight} />
      ))}
      {[-7.6, 7.6].map((x) => (
        <Box key={x} size={[0.6, 6.6, 0.3]} position={[x, 5.7, ROOM.minZ + 0.15]} material={m.wallLight} />
      ))}

      {/* Yon devor pilastrlari */}
      {sidePilasters.map((z) => (
        <group key={z}>
          <Box size={[0.3, 6.6, 0.7]} position={[ROOM.minX + 0.15, 5.7, z]} material={m.wallLight} />
          <Box size={[0.3, 6.6, 0.7]} position={[ROOM.maxX - 0.15, 5.7, z]} material={m.wallLight} />
        </group>
      ))}

      {/* Karniz (shift ostidagi bezak) */}
      <Box size={[W, 0.35, 0.4]} position={[0, H - 0.18, ROOM.minZ + 0.2]} material={m.wallLight} shadow={false} />
      <Box size={[0.4, 0.35, D]} position={[ROOM.minX + 0.2, H - 0.18, CZ]} material={m.wallLight} shadow={false} />
      <Box size={[0.4, 0.35, D]} position={[ROOM.maxX - 0.2, H - 0.18, CZ]} material={m.wallLight} shadow={false} />

      {/* Yog'och qoplama (wainscot) */}
      <PanelGrid origin={[ROOM.minX, 0, ROOM.minZ + 0.03]} width={W} height={2.4} cols={14} rows={3} frame={m.wood} inset={m.woodDark} />
      <PanelGrid origin={[ROOM.minX + 0.03, 0, ROOM.maxZ]} width={D} height={2.4} cols={18} rows={3} frame={m.wood} inset={m.woodDark} rotationY={Math.PI / 2} />
      <PanelGrid origin={[ROOM.maxX - 0.03, 0, ROOM.minZ]} width={D} height={2.4} cols={18} rows={3} frame={m.wood} inset={m.woodDark} rotationY={-Math.PI / 2} />
      <PanelGrid origin={[ROOM.maxX, 0, ROOM.maxZ - 0.03]} width={W} height={2.4} cols={14} rows={3} frame={m.wood} inset={m.woodDark} rotationY={Math.PI} />

      {/* Osma chiroqlar */}
      {[-6, 0, 6].flatMap((z) =>
        [-4, 4].map((x) => (
          <group key={`${x}-${z}`} position={[x, 0, z]}>
            <mesh position={[0, 8.2, 0]} material={m.metal}>
              <cylinderGeometry args={[0.01, 0.01, 1.6, 6]} />
            </mesh>
            <mesh position={[0, 7.3, 0]} material={m.goldGlow}>
              <cylinderGeometry args={[0.32, 0.1, 0.22, 24, 1, true]} />
            </mesh>
            <mesh position={[0, 7.22, 0]}>
              <sphereGeometry args={[0.13, 16, 12]} />
              <meshStandardMaterial color="#fff3d6" emissive="#ffd99a" emissiveIntensity={6} toneMapped={false} />
            </mesh>
          </group>
        )),
      )}
    </group>
  );
}
