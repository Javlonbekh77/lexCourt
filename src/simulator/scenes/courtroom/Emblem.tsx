import { getMaterials } from "./materials";

type V3 = [number, number, number];

/** Adolat tarozisi tasvirlangan oltin gerb (sudya minbari ustida). */
export function Emblem({ position }: { position: V3 }) {
  const m = getMaterials();
  const rays = Array.from({ length: 16 }, (_, i) => (i / 16) * Math.PI * 2);

  return (
    <group position={position}>
      {/* quyosh nurlari */}
      {rays.map((a) => (
        <mesh key={a} position={[Math.cos(a) * 0.95, Math.sin(a) * 0.95, -0.05]} rotation={[0, 0, a - Math.PI / 2]} material={m.gold}>
          <coneGeometry args={[0.07, 0.38, 4]} />
        </mesh>
      ))}
      {/* tashqi halqa */}
      <mesh material={m.goldGlow}>
        <torusGeometry args={[0.72, 0.06, 16, 64]} />
      </mesh>
      {/* ichki disk */}
      <mesh position={[0, 0, -0.03]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.7, 0.7, 0.05, 48]} />
        <meshStandardMaterial color="#1d3d6b" roughness={0.4} metalness={0.3} />
      </mesh>
      {/* tarozi */}
      <group position={[0, -0.05, 0.06]}>
        <mesh position={[0, 0.05, 0]} material={m.gold}>
          <cylinderGeometry args={[0.025, 0.025, 0.8, 12]} />
        </mesh>
        <mesh position={[0, -0.37, 0]} material={m.gold}>
          <cylinderGeometry args={[0.16, 0.2, 0.06, 24]} />
        </mesh>
        <mesh position={[0, 0.42, 0]} material={m.goldGlow}>
          <sphereGeometry args={[0.05, 16, 12]} />
        </mesh>
        <mesh position={[0, 0.36, 0]} rotation={[0, 0, Math.PI / 2]} material={m.gold}>
          <cylinderGeometry args={[0.018, 0.018, 0.86, 12]} />
        </mesh>
        {[-0.4, 0.4].map((x) => (
          <group key={x} position={[x, 0.36, 0]}>
            {[-0.09, 0.09].map((dx) => (
              <mesh key={dx} position={[dx / 2, -0.15, 0]} rotation={[0, 0, dx > 0 ? 0.28 : -0.28]} material={m.gold}>
                <cylinderGeometry args={[0.006, 0.006, 0.31, 6]} />
              </mesh>
            ))}
            <mesh position={[0, -0.32, 0]} material={m.goldGlow}>
              <sphereGeometry args={[0.13, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
            </mesh>
          </group>
        ))}
      </group>
      {/* sakkiz qirrali yulduz */}
      <group position={[0, 1.25, 0]}>
        {[0, Math.PI / 4].map((r) => (
          <mesh key={r} rotation={[0, 0, r]} material={m.goldGlow}>
            <boxGeometry args={[0.2, 0.2, 0.04]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
