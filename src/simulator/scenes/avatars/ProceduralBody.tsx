import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { SIT_DROP, damp, type Motion } from "./motion";

export interface AvatarLook {
  skin: string;
  hair: string;
  suit: string;
  shirt: string;
  tie: string;
  pants?: string;
  /** AI advokat uchun yonib turuvchi aksent */
  glow?: string;
  robe?: boolean;
  longHair?: boolean;
  glasses?: boolean;
  bald?: boolean;
}

interface Props {
  look: AvatarLook;
  motion: RefObject<Motion>;
}

function Leg({ side, mat, refs }: { side: number; mat: Record<string, THREE.Material>; refs: { hip: RefObject<THREE.Group | null>; knee: RefObject<THREE.Group | null> } }) {
  return (
    <group ref={refs.hip} position={[0.1 * side, 0.92, 0]}>
      <mesh position={[0, -0.23, 0]} material={mat.pants} castShadow>
        <cylinderGeometry args={[0.088, 0.075, 0.48, 12]} />
      </mesh>
      <group ref={refs.knee} position={[0, -0.46, 0]}>
        <mesh position={[0, -0.21, 0]} material={mat.pants} castShadow>
          <cylinderGeometry args={[0.072, 0.062, 0.44, 12]} />
        </mesh>
        <mesh position={[0, -0.43, 0.05]} material={mat.shoe} castShadow>
          <boxGeometry args={[0.105, 0.07, 0.27]} />
        </mesh>
      </group>
    </group>
  );
}

function Arm({ side, mat, upper, fore }: { side: number; mat: Record<string, THREE.Material>; upper: RefObject<THREE.Group | null>; fore: RefObject<THREE.Group | null> }) {
  return (
    <group ref={upper} position={[0.25 * side, 0.6, 0]}>
      <mesh position={[0, -0.17, 0]} material={mat.suit} castShadow>
        <cylinderGeometry args={[0.058, 0.05, 0.34, 10]} />
      </mesh>
      <group ref={fore} position={[0, -0.33, 0]}>
        <mesh position={[0, -0.15, 0]} material={mat.suit} castShadow>
          <cylinderGeometry args={[0.05, 0.044, 0.3, 10]} />
        </mesh>
        <mesh position={[0, -0.31, 0]} material={mat.shirt}>
          <cylinderGeometry args={[0.046, 0.046, 0.03, 10]} />
        </mesh>
        <mesh position={[0, -0.35, 0]} scale={[0.8, 1.15, 0.55]} material={mat.skin}>
          <sphereGeometry args={[0.05, 12, 10]} />
        </mesh>
      </group>
    </group>
  );
}

/** Stilizatsiyalangan inson tanasi (GLB avatar bo'lmaganda). */
export function ProceduralBody({ look, motion }: Props) {
  const body = useRef<THREE.Group>(null);
  const torso = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const mouth = useRef<THREE.Mesh>(null);
  const eyes = useRef<THREE.Group>(null);
  const hipL = useRef<THREE.Group>(null);
  const hipR = useRef<THREE.Group>(null);
  const kneeL = useRef<THREE.Group>(null);
  const kneeR = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);
  const foreL = useRef<THREE.Group>(null);
  const foreR = useRef<THREE.Group>(null);

  const mat = useMemo(
    () => ({
      skin: new THREE.MeshStandardMaterial({ color: look.skin, roughness: 0.55 }),
      hair: new THREE.MeshStandardMaterial({ color: look.hair, roughness: 0.75 }),
      suit: new THREE.MeshStandardMaterial({ color: look.suit, roughness: look.robe ? 0.8 : 0.55 }),
      pants: new THREE.MeshStandardMaterial({ color: look.robe ? look.suit : (look.pants ?? look.suit), roughness: 0.6 }),
      shirt: new THREE.MeshStandardMaterial({ color: look.shirt, roughness: 0.6 }),
      tie: new THREE.MeshStandardMaterial({
        color: look.tie,
        roughness: 0.4,
        emissive: look.glow ?? "#000000",
        emissiveIntensity: look.glow ? 2.2 : 0,
        toneMapped: !look.glow,
      }),
      dark: new THREE.MeshStandardMaterial({ color: "#161210", roughness: 0.35 }),
      lip: new THREE.MeshStandardMaterial({ color: "#7a3a36", roughness: 0.6 }),
      shoe: new THREE.MeshStandardMaterial({ color: "#0d0d0d", roughness: 0.3, metalness: 0.2 }),
    }),
    [look],
  );

  useFrame((_, dt) => {
    const m = motion.current;
    if (!m || !body.current) return;
    const { t, sit, walk, walkPhase, gesture, speak } = m;

    body.current.position.y = -SIT_DROP * sit + Math.abs(Math.sin(walkPhase)) * 0.025 * walk;

    // oyoqlar: o'tirish + yurish
    const swing = Math.sin(walkPhase) * 0.45 * walk;
    const hipBase = -Math.PI / 2 * sit;
    hipL.current!.rotation.x = hipBase + swing;
    hipR.current!.rotation.x = hipBase - swing;
    kneeL.current!.rotation.x = (Math.PI / 2) * sit + Math.max(0, -Math.sin(walkPhase)) * 0.7 * walk;
    kneeR.current!.rotation.x = (Math.PI / 2) * sit + Math.max(0, Math.sin(walkPhase)) * 0.7 * walk;

    // tana: nafas va o'tirganda biroz oldinga egilish
    torso.current!.scale.y = 1 + Math.sin(t * 1.6) * 0.012;
    torso.current!.rotation.x = 0.08 * sit + 0.05 * gesture;

    // bosh
    head.current!.rotation.y = m.yaw;
    head.current!.rotation.x = m.pitch;
    mouth.current!.scale.y = 0.4 + speak * 3.2;
    eyes.current!.scale.y = m.blink ? 0.1 : 1;

    // qo'llar
    const restX = -0.15 - sit * 0.55; // o'tirganda qo'llar stolga
    const armSwing = Math.sin(walkPhase) * 0.4 * walk;
    const gx = -0.55 - Math.sin(t * 2.1) * 0.35;
    armR.current!.rotation.x = damp(armR.current!.rotation.x, restX + armSwing + gesture * gx, 6, dt);
    armR.current!.rotation.z = 0.12 + gesture * Math.sin(t * 1.4) * 0.15;
    foreR.current!.rotation.x = damp(foreR.current!.rotation.x, -0.35 - sit * 0.9 - gesture * (0.6 + Math.sin(t * 3.1) * 0.3), 6, dt);
    armL.current!.rotation.x = damp(armL.current!.rotation.x, restX - armSwing + gesture * (-0.2 + Math.sin(t * 1.7 + 1) * 0.15), 6, dt);
    armL.current!.rotation.z = -0.12;
    foreL.current!.rotation.x = damp(foreL.current!.rotation.x, -0.35 - sit * 0.9, 6, dt);
  });

  return (
    <group ref={body}>
      <Leg side={-1} mat={mat} refs={{ hip: hipR, knee: kneeR }} />
      <Leg side={1} mat={mat} refs={{ hip: hipL, knee: kneeL }} />

      <group ref={torso} position={[0, 0.92, 0]}>
        {look.robe ? (
          <mesh position={[0, 0.22, 0]} material={mat.suit} castShadow>
            <cylinderGeometry args={[0.24, 0.33, 0.95, 20]} />
          </mesh>
        ) : (
          <>
            <mesh position={[0, 0.05, 0]} material={mat.pants} castShadow>
              <boxGeometry args={[0.36, 0.16, 0.22]} />
            </mesh>
            <mesh position={[0, 0.36, 0]} scale={[1, 1, 0.62]} material={mat.suit} castShadow>
              <cylinderGeometry args={[0.22, 0.18, 0.6, 18]} />
            </mesh>
            {/* latsanlar (kostyum yoqasi) */}
            {[-1, 1].map((s) => (
              <mesh key={s} position={[0.055 * s, 0.5, 0.128]} rotation={[-0.1, 0, 0.35 * s]} material={mat.suit}>
                <boxGeometry args={[0.05, 0.26, 0.012]} />
              </mesh>
            ))}
          </>
        )}
        <mesh position={[0, 0.52, look.robe ? 0.2 : 0.122]} rotation={[-0.08, 0, 0]} material={mat.shirt}>
          <boxGeometry args={[0.13, 0.22, 0.02]} />
        </mesh>
        <mesh position={[0, 0.48, look.robe ? 0.215 : 0.136]} rotation={[-0.08, 0, 0]} material={mat.tie}>
          <boxGeometry args={look.robe ? [0.09, 0.14, 0.02] : [0.05, 0.26, 0.015]} />
        </mesh>
        {look.glow && (
          <mesh position={[-0.11, 0.6, 0.13]} material={mat.tie}>
            <sphereGeometry args={[0.018, 10, 8]} />
          </mesh>
        )}
        {[-0.21, 0.21].map((x) => (
          <mesh key={x} position={[x, 0.6, 0]} material={mat.suit} castShadow>
            <sphereGeometry args={[look.robe ? 0.11 : 0.095, 14, 10]} />
          </mesh>
        ))}

        <Arm side={1} mat={mat} upper={armL} fore={foreL} />
        <Arm side={-1} mat={mat} upper={armR} fore={foreR} />

        <mesh position={[0, 0.7, 0]} material={mat.skin}>
          <cylinderGeometry args={[0.055, 0.06, 0.12, 12]} />
        </mesh>

        <group ref={head} position={[0, 0.8, 0]}>
          <mesh position={[0, 0.03, 0]} scale={[0.9, 1.08, 0.95]} material={mat.skin} castShadow>
            <sphereGeometry args={[0.115, 28, 20]} />
          </mesh>
          {/* jag' chizig'i */}
          <mesh position={[0, -0.04, 0.02]} scale={[0.8, 0.55, 0.85]} material={mat.skin}>
            <sphereGeometry args={[0.1, 20, 14]} />
          </mesh>
          {!look.bald && (
            <mesh position={[0, 0.065, -0.008]} rotation={[-0.15, 0, 0]} scale={[0.96, 0.95, 1.03]} material={mat.hair} castShadow>
              <sphereGeometry args={[0.12, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
            </mesh>
          )}
          {look.bald && (
            <mesh position={[0, 0.02, -0.02]} scale={[1, 0.7, 1]} material={mat.hair}>
              <torusGeometry args={[0.1, 0.025, 8, 24, Math.PI]} />
            </mesh>
          )}
          {look.longHair && (
            <mesh position={[0, -0.05, -0.05]} material={mat.hair} castShadow>
              <cylinderGeometry args={[0.115, 0.135, 0.3, 18, 1, true, Math.PI * 0.55, Math.PI * 0.9]} />
            </mesh>
          )}
          {[-0.103, 0.103].map((x) => (
            <mesh key={x} position={[x, 0.02, 0]} scale={[0.5, 1, 0.8]} material={mat.skin}>
              <sphereGeometry args={[0.026, 10, 8]} />
            </mesh>
          ))}
          <group ref={eyes} position={[0, 0.035, 0.098]}>
            {[-0.038, 0.038].map((x) => (
              <group key={x} position={[x, 0, 0]}>
                <mesh scale={[1.3, 0.8, 0.6]}>
                  <sphereGeometry args={[0.017, 12, 8]} />
                  <meshStandardMaterial color="#f4efe8" roughness={0.3} />
                </mesh>
                <mesh position={[0, 0, 0.008]} material={mat.dark}>
                  <sphereGeometry args={[0.01, 10, 8]} />
                </mesh>
              </group>
            ))}
          </group>
          {[-0.04, 0.04].map((x) => (
            <mesh key={x} position={[x, 0.068, 0.103]} rotation={[0, 0, x > 0 ? -0.12 : 0.12]} material={mat.hair}>
              <boxGeometry args={[0.042, 0.009, 0.01]} />
            </mesh>
          ))}
          <mesh position={[0, 0.005, 0.112]} rotation={[Math.PI / 2 + 0.3, 0, 0]} material={mat.skin}>
            <coneGeometry args={[0.017, 0.045, 8]} />
          </mesh>
          <mesh ref={mouth} position={[0, -0.048, 0.098]} material={mat.lip}>
            <boxGeometry args={[0.044, 0.01, 0.012]} />
          </mesh>
          {look.glasses && (
            <group position={[0, 0.035, 0.112]}>
              {[-0.038, 0.038].map((x) => (
                <mesh key={x} position={[x, 0, 0]} material={mat.dark}>
                  <torusGeometry args={[0.024, 0.004, 6, 18]} />
                </mesh>
              ))}
              <mesh material={mat.dark}>
                <boxGeometry args={[0.028, 0.004, 0.004]} />
              </mesh>
            </group>
          )}
        </group>
      </group>
    </group>
  );
}
