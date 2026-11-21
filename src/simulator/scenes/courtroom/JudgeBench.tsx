import { Emblem } from "./Emblem";
import { Microphone, Monitor, OfficeChair, WaterCup } from "./Furniture";
import { getMaterials } from "./materials";
import { Box, PanelGrid } from "./primitives";

const BACK_Z = -11.85;

/** Sudyalar minbari: baland supa, o'ymakor old panel, soyabon va gerb. */
export function JudgeBench() {
  const m = getMaterials();
  const corbels = [-4.6, -3.45, -2.3, -1.15, 0, 1.15, 2.3, 3.45, 4.6];

  return (
    <group>
      {/* Supa */}
      <Box size={[13, 0.9, 4.6]} position={[0, 0.45, -9.7]} material={m.woodDark} />
      <Box size={[13.1, 0.06, 4.7]} position={[0, 0.92, -9.7]} material={m.carpet} />
      {/* Sudya kursisi uchun qo'shimcha ko'tarma */}
      <Box size={[8, 0.45, 2.2]} position={[0, 1.15, -9.6]} material={m.woodDark} />

      {/* Minbar old devori */}
      <Box size={[10.6, 2.05, 0.5]} position={[0, 1.025, -7.2]} material={m.wood} />
      <PanelGrid origin={[-5.3, 0.12, -6.94]} width={10.6} height={1.6} cols={9} rows={2} frame={m.wood} inset={m.woodDark} />
      <Box size={[11.0, 0.09, 1.3]} position={[0, 2.09, -7.45]} material={m.woodTrim} />
      <Box size={[10.6, 0.012, 1.0]} position={[0, 2.14, -7.55]} material={m.leather} shadow={false} />
      {corbels.map((x) => (
        <group key={x} position={[x, 1.86, -6.86]}>
          <Box size={[0.2, 0.36, 0.22]} material={m.woodTrim} />
          <mesh position={[0, -0.18, 0.04]} rotation={[0, Math.PI / 2, 0]} material={m.woodTrim}>
            <torusGeometry args={[0.07, 0.03, 8, 14, Math.PI]} />
          </mesh>
        </group>
      ))}
      {/* Yon qanotlar */}
      {[-5.3, 5.3].map((x) => (
        <Box key={x} size={[0.5, 2.05, 3.2]} position={[x, 1.025, -8.6]} material={m.wood} />
      ))}

      {/* Minbar ustidagi buyumlar */}
      <Monitor position={[-3.6, 2.15, -7.75]} rotationY={Math.PI + 0.25} />
      <Monitor position={[3.4, 2.15, -7.75]} rotationY={Math.PI - 0.2} scale={0.8} />
      <Microphone position={[0.5, 2.15, -7.75]} rotationY={Math.PI - 0.3} />
      <Microphone position={[-2.4, 2.15, -7.7]} rotationY={Math.PI} />
      <Microphone position={[2.4, 2.15, -7.7]} rotationY={Math.PI} />
      <WaterCup position={[0.9, 2.15, -7.6]} />
      <Box size={[0.42, 0.02, 0.3]} position={[-0.6, 2.16, -7.6]} rotation={[0, 0.15, 0]} material={m.paper} />
      {/* Sudya bolg'asi */}
      <group position={[0.55, 2.17, -7.35]} rotation={[0, 0.6, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={m.woodDark} castShadow>
          <cylinderGeometry args={[0.045, 0.045, 0.16, 16]} />
        </mesh>
        <mesh position={[0, 0, 0.13]} rotation={[Math.PI / 2, 0, 0]} material={m.woodTrim} castShadow>
          <cylinderGeometry args={[0.012, 0.012, 0.24, 8]} />
        </mesh>
      </group>

      {/* Kursilar */}
      <OfficeChair position={[0, 1.37, -9.0]} rotationY={0} highBack />
      <OfficeChair position={[-2.4, 1.37, -9.0]} highBack />
      <OfficeChair position={[2.4, 1.37, -9.0]} highBack />

      {/* Orqa fon: baland o'ymakor panel + soyabon */}
      <Box size={[5.6, 5.3, 0.3]} position={[0, 3.55, BACK_Z]} material={m.wood} />
      <PanelGrid origin={[-2.3, 1.7, BACK_Z + 0.16]} width={4.6} height={3.6} cols={3} rows={1} frame={m.wood} inset={m.woodDark} />
      {[-2.75, 2.75].map((x) => (
        <group key={x}>
          <Box size={[0.5, 5.3, 0.55]} position={[x, 3.55, BACK_Z + 0.1]} material={m.woodTrim} />
          <Box size={[0.42, 1.0, 0.75]} position={[x, 5.6, BACK_Z + 0.35]} material={m.wood} />
          <Box size={[0.3, 0.5, 0.5]} position={[x, 4.95, BACK_Z + 0.35]} material={m.woodTrim} />
        </group>
      ))}
      {[-1.9, 1.9].map((x) => (
        <Box key={x} size={[0.28, 0.75, 0.6]} position={[x, 5.75, BACK_Z + 0.3]} material={m.woodTrim} />
      ))}
      <Box size={[6.8, 0.55, 1.5]} position={[0, 6.35, BACK_Z + 0.55]} material={m.wood} />
      <Box size={[7.1, 0.12, 1.7]} position={[0, 6.68, BACK_Z + 0.6]} material={m.woodTrim} />
      <Box size={[6.6, 0.1, 1.4]} position={[0, 6.04, BACK_Z + 0.5]} material={m.woodTrim} />

      <Emblem position={[0, 7.75, BACK_Z + 0.45]} />

      {/* Yon eshiklar */}
      {[-5.6, 5.6].map((x) => (
        <group key={x} position={[x, 0.92, BACK_Z + 0.05]}>
          <Box size={[1.7, 3.1, 0.22]} position={[0, 1.55, 0]} material={m.wood} />
          <Box size={[1.25, 2.75, 0.1]} position={[0, 1.4, 0.13]} material={m.woodDark} />
          <Box size={[0.45, 1.1, 0.04]} position={[-0.28, 1.95, 0.19]} material={m.wood} shadow={false} />
          <Box size={[0.45, 1.1, 0.04]} position={[0.28, 1.95, 0.19]} material={m.wood} shadow={false} />
          <Box size={[0.45, 0.9, 0.04]} position={[-0.28, 0.65, 0.19]} material={m.wood} shadow={false} />
          <Box size={[0.45, 0.9, 0.04]} position={[0.28, 0.65, 0.19]} material={m.wood} shadow={false} />
          <Box size={[2.0, 0.28, 0.4]} position={[0, 3.2, 0.06]} material={m.woodTrim} />
          <mesh position={[0.48, 1.35, 0.22]} material={m.gold}>
            <sphereGeometry args={[0.04, 12, 8]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
