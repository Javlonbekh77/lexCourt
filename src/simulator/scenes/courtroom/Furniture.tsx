import { getMaterials } from "./materials";
import { Box } from "./primitives";

type V3 = [number, number, number];

export function OfficeChair({ position, rotationY = 0, highBack = false }: { position: V3; rotationY?: number; highBack?: boolean }) {
  const m = getMaterials();
  const backH = highBack ? 1.05 : 0.55;
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.25, 0]} material={m.metal}>
        <cylinderGeometry args={[0.03, 0.03, 0.45, 8]} />
      </mesh>
      <mesh position={[0, 0.03, 0]} material={m.metal}>
        <cylinderGeometry args={[0.3, 0.3, 0.04, 5]} />
      </mesh>
      <Box size={[0.56, 0.1, 0.54]} position={[0, 0.5, 0]} material={m.chair} />
      <Box size={[0.56, backH, 0.1]} position={[0, 0.55 + backH / 2, -0.25]} rotation={[-0.08, 0, 0]} material={m.chair} />
      {[-0.3, 0.3].map((x) => (
        <Box key={x} size={[0.05, 0.05, 0.4]} position={[x, 0.75, -0.02]} material={m.chair} />
      ))}
    </group>
  );
}

export function Microphone({ position, rotationY = 0 }: { position: V3; rotationY?: number }) {
  const m = getMaterials();
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh material={m.black}>
        <cylinderGeometry args={[0.06, 0.07, 0.03, 16]} />
      </mesh>
      <mesh position={[0, 0.22, 0.08]} rotation={[0.38, 0, 0]} material={m.black}>
        <cylinderGeometry args={[0.007, 0.007, 0.48, 6]} />
      </mesh>
      <mesh position={[0, 0.44, 0.17]} rotation={[0.9, 0, 0]} material={m.black}>
        <cylinderGeometry args={[0.012, 0.009, 0.08, 8]} />
      </mesh>
      <mesh position={[0, 0.455, 0.19]}>
        <sphereGeometry args={[0.006, 8, 6]} />
        <meshStandardMaterial color="#ff3b30" emissive="#ff2a1a" emissiveIntensity={4} toneMapped={false} />
      </mesh>
    </group>
  );
}

export function Monitor({ position, rotationY = 0, scale = 1 }: { position: V3; rotationY?: number; scale?: number }) {
  const m = getMaterials();
  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      <Box size={[0.5, 0.34, 0.03]} position={[0, 0.3, 0]} material={m.black} />
      <mesh position={[0, 0.3, 0.017]} material={m.screen}>
        <planeGeometry args={[0.46, 0.3]} />
      </mesh>
      <Box size={[0.04, 0.14, 0.04]} position={[0, 0.07, -0.02]} material={m.black} />
      <Box size={[0.2, 0.015, 0.14]} position={[0, 0.0, 0]} material={m.black} />
    </group>
  );
}

export function WaterCup({ position }: { position: V3 }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.005, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.01, 20]} />
        <meshStandardMaterial color="#f4f1ea" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.035, 0.028, 0.1, 16]} />
        <meshStandardMaterial color="#ffffff" roughness={0.3} />
      </mesh>
    </group>
  );
}

/** Stol ustidagi qiya minbar (lectern). */
export function Lectern({ position, rotationY = 0 }: { position: V3; rotationY?: number }) {
  const m = getMaterials();
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <Box size={[0.12, 0.3, 0.12]} position={[0, 0.15, 0]} material={m.wood} />
      <Box size={[0.7, 0.035, 0.5]} position={[0, 0.33, 0]} rotation={[0.32, 0, 0]} material={m.woodTrim} />
      <Box size={[0.7, 0.03, 0.03]} position={[0, 0.27, 0.24]} material={m.wood} />
      <Box size={[0.32, 0.005, 0.42]} position={[0.08, 0.352, 0]} rotation={[0.32, 0, 0]} material={m.paper} shadow={false} />
    </group>
  );
}

/** Advokatlar stoli: yog'och korpus + yashil charm qoplama. */
export function CounselTable({ position, width = 3.4, rotationY = 0 }: { position: V3; width?: number; rotationY?: number }) {
  const m = getMaterials();
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <Box size={[width, 0.72, 0.85]} position={[0, 0.36, 0]} material={m.wood} />
      {/* old (sudya tomonga qaragan) panellar */}
      {Array.from({ length: 4 }, (_, i) => (
        <Box
          key={i}
          size={[width / 4 - 0.14, 0.5, 0.02]}
          position={[-width / 2 + (i + 0.5) * (width / 4), 0.38, -0.435]}
          material={m.woodDark}
          shadow={false}
        />
      ))}
      <Box size={[width + 0.1, 0.06, 0.95]} position={[0, 0.75, 0]} material={m.woodTrim} />
      <Box size={[width - 0.1, 0.012, 0.8]} position={[0, 0.786, 0]} material={m.leather} shadow={false} />
      {/* bezakli oyoq-tirgaklar */}
      {[-width / 2 + 0.08, width / 2 - 0.08].map((x) => (
        <mesh key={x} position={[x, 0.55, 0.42]} rotation={[0, Math.PI / 2, 0]} material={m.woodTrim} castShadow>
          <torusGeometry args={[0.12, 0.035, 10, 20, Math.PI * 1.4]} />
        </mesh>
      ))}
    </group>
  );
}

/** Kotib (sud kotibi) stoli: sudya minbari oldida. */
export function ClerkDesk() {
  const m = getMaterials();
  const z = -5.6;
  return (
    <group>
      <Box size={[7.2, 1.0, 0.9]} position={[0, 0.5, z]} material={m.wood} />
      {Array.from({ length: 6 }, (_, i) => (
        <Box key={i} size={[1.04, 0.66, 0.03]} position={[-3 + i * 1.2, 0.5, z + 0.46]} material={m.woodDark} shadow={false} />
      ))}
      <Box size={[7.4, 0.06, 1.05]} position={[0, 1.03, z]} material={m.woodTrim} />
      <Box size={[7.0, 0.012, 0.85]} position={[0, 1.066, z]} material={m.leather} shadow={false} />
      <Monitor position={[-1.6, 1.07, z - 0.1]} rotationY={Math.PI * 0.08} />
      <Monitor position={[0.3, 1.07, z - 0.15]} />
      <Monitor position={[1.5, 1.07, z - 0.1]} rotationY={-Math.PI * 0.06} scale={1.2} />
      <Microphone position={[-0.6, 1.07, z + 0.1]} rotationY={Math.PI} />
      <OfficeChair position={[-1.0, 0, z - 0.9]} />
      <OfficeChair position={[1.0, 0, z - 0.9]} />
    </group>
  );
}

/** Ustunli dinamik (karnay). */
export function SpeakerPole({ position }: { position: V3 }) {
  const m = getMaterials();
  return (
    <group position={position}>
      <mesh position={[0, 2.2, 0]} material={m.black}>
        <cylinderGeometry args={[0.025, 0.025, 4.4, 8]} />
      </mesh>
      <Box size={[0.24, 0.8, 0.22]} position={[0, 4.7, 0]} material={m.black} />
      <Box size={[0.4, 0.04, 0.4]} position={[0, 0.02, 0]} material={m.black} />
    </group>
  );
}

export function WallTv({ position }: { position: V3 }) {
  const m = getMaterials();
  return (
    <group position={position} rotation={[0, -Math.PI / 2, 0]}>
      <Box size={[1.9, 1.1, 0.06]} material={m.black} />
      <mesh position={[0, 0, 0.032]}>
        <planeGeometry args={[1.82, 1.02]} />
        <meshStandardMaterial color="#141a22" emissive="#2a3a52" emissiveIntensity={0.25} roughness={0.15} />
      </mesh>
    </group>
  );
}

/** Guvohlar minbari: ko'tarilgan supa, panjara va mikrofon. */
export function WitnessStand() {
  const m = getMaterials();
  return (
    <group position={[6.6, 0, -4.6]}>
      <Box size={[1.6, 0.3, 1.6]} position={[0, 0.15, 0]} material={m.woodDark} />
      <Box size={[1.62, 0.02, 1.62]} position={[0, 0.31, 0]} material={m.carpet} shadow={false} />
      {/* old panel (zal markaziga qaragan) */}
      <Box size={[0.08, 1.05, 1.6]} position={[-0.78, 0.82, 0]} material={m.wood} />
      <Box size={[0.2, 0.06, 1.7]} position={[-0.78, 1.37, 0]} material={m.woodTrim} />
      {/* yon panjaralar */}
      {[-0.78, 0.78].map((z) => (
        <group key={z}>
          <Box size={[1.6, 0.06, 0.08]} position={[0, 1.33, z]} material={m.woodTrim} />
          {[-0.5, 0, 0.5].map((x) => (
            <Box key={x} size={[0.05, 1.0, 0.05]} position={[x, 0.82, z]} material={m.wood} />
          ))}
        </group>
      ))}
      <Microphone position={[-0.72, 1.4, -0.3]} rotationY={-Math.PI / 2 + 0.4} />
    </group>
  );
}
