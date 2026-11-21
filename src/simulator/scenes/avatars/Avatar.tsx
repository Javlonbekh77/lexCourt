import { useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { getSpeechLevel } from "../../features/court/voice";
import { JUDGE_WALK_MS, WITNESS_WALK_MS } from "../../lib/trial";
import { useCourtStore } from "../../store/useCourtStore";
import type { PostureKey, Role } from "../../types";
import type { RealAvatar } from "../../data/avatars";
import { RealBody } from "./RigBody";
import { damp, newMotion } from "./motion";
import { ProceduralBody, type AvatarLook } from "./ProceduralBody";
import { JUDGE_PATH, SEATS, WITNESS_PATH } from "./seats";

type V3 = [number, number, number];

interface AvatarProps {
  /** Gapiradigan rol (tomoshabinlarda yo'q) */
  role?: Role;
  postureKey: PostureKey;
  position: V3;
  rotationY: number;
  look: AvatarLook;
  /** Realistik avatar (bo'lmasa — protsedural figura) */
  real?: RealAvatar | null;
  seed?: number;
}

const tmp = new THREE.Vector3();
const lengthOf = (path: V3[]) =>
  path.slice(1).reduce((n, p, i) => n + new THREE.Vector3(...p).distanceTo(new THREE.Vector3(...path[i])), 0);
const PATHS = {
  judge: { path: JUDGE_PATH, len: lengthOf(JUDGE_PATH), ms: JUDGE_WALK_MS },
  witness: { path: WITNESS_PATH, len: lengthOf(WITNESS_PATH), ms: WITNESS_WALK_MS },
};

/** Yo'l bo'ylab (0..1) nuqta va yo'nalish. */
function samplePath(path: V3[], total: number, u: number, out: THREE.Vector3): number {
  let d = u * total;
  for (let i = 1; i < path.length; i++) {
    const a = new THREE.Vector3(...path[i - 1]);
    const b = new THREE.Vector3(...path[i]);
    const len = a.distanceTo(b);
    if (d <= len || i === path.length - 1) {
      out.lerpVectors(a, b, Math.min(1, d / len));
      return Math.atan2(b.x - a.x, b.z - a.z);
    }
    d -= len;
  }
  return 0;
}

/**
 * Avatar kontrolleri: o'tirish/turish, yurish, bosh burish, gapirish va imo-ishoralarni hisoblaydi.
 * Tana (protsedural yoki GLB) shu "motion" obyektini o'qiydi.
 */
export function Avatar({ role, postureKey, position, rotationY, look, real, seed = 0 }: AvatarProps) {
  const root = useRef<THREE.Group>(null);
  const motion = useRef(newMotion());
  const phase = useMemo(() => seed * 1.37 + Math.random() * 5, [seed]);
  const blinkEvery = useMemo(() => 3 + Math.random() * 2.5, []);

  useFrame((state, dt) => {
    const g = root.current;
    if (!g) return;
    const m = motion.current;
    const st = useCourtStore.getState();
    m.t = state.clock.elapsedTime + phase;

    // --- Kirib kelish (sudya eshikdan, guvoh galereyadan) ---
    let walking = false;
    let sitTarget = st.postures[postureKey] === "sit" ? 1 : 0;
    if (role === "judge" || role === "witness") {
      const enterAt = role === "judge" ? st.judgeEnterAt : st.witnessEnterAt;
      if (role === "judge") g.visible = st.judgePresent;
      if (enterAt !== null) {
        const P = PATHS[role];
        const u = (performance.now() - enterAt) / P.ms;
        if (u < 0.85) {
          walking = true;
          const heading = samplePath(P.path, P.len, Math.min(1, u / 0.85), tmp);
          g.position.copy(tmp);
          g.rotation.y = THREE.MathUtils.damp(g.rotation.y, heading, 8, dt);
          sitTarget = 0;
        } else {
          g.position.set(...position);
          g.rotation.y = THREE.MathUtils.damp(g.rotation.y, rotationY, 6, dt);
          if (role === "judge") sitTarget = st.postures.judge === "stand" ? 0 : 1;
        }
      }
    }

    m.walk = damp(m.walk, walking ? 1 : 0, 8, dt);
    if (walking) m.walkPhase += dt * 7.5;
    m.sit = damp(m.sit, sitTarget, 3.2, dt);

    // --- Gapirish ---
    const isSpeaking = !!role && st.speaking === role;
    m.speak = damp(m.speak, isSpeaking ? getSpeechLevel(state.clock.elapsedTime) : 0, 18, dt);
    m.gesture = damp(m.gesture, isSpeaking && m.sit < 0.5 ? 1 : 0, 3, dt);

    // --- Qarash: gapirayotgan odamga ---
    const focus: Role | null =
      st.speaking && st.speaking !== role
        ? st.speaking
        : st.activeSpeaker !== "wide" && st.activeSpeaker !== "entrance" && st.activeSpeaker !== role
          ? st.activeSpeaker
          : null;
    let yaw = Math.sin(m.t * 0.4) * 0.1;
    let pitch = 0;
    if (focus && !walking) {
      tmp.set(...SEATS[focus].headWorld);
      g.worldToLocal(tmp);
      const headY = 1.62 - m.sit * 0.42;
      yaw = THREE.MathUtils.clamp(Math.atan2(tmp.x, tmp.z), -1.0, 1.0);
      pitch = THREE.MathUtils.clamp(-Math.atan2(tmp.y - headY, Math.hypot(tmp.x, tmp.z)), -0.35, 0.35);
    }
    // "O'ylash": javob tayyorlanayotganda bosh biroz egiladi, sekin chayqaladi
    if (role && st.phase === "thinking" && st.activeSpeaker === role && !isSpeaking) {
      pitch += 0.16;
      yaw += Math.sin(m.t * 0.7) * 0.18;
    }
    if (isSpeaking) {
      yaw += Math.sin(m.t * 1.3) * 0.12;
      pitch += Math.sin(m.t * 6.5) * 0.05 * m.speak - 0.03;
    }
    m.yaw = damp(m.yaw, yaw, 4, dt);
    m.pitch = damp(m.pitch, pitch, 4, dt);
    m.blink = m.t % blinkEvery < 0.12;
  });

  return (
    <group ref={root} position={position} rotation={[0, rotationY, 0]}>
      {real ? (
        <Suspense fallback={<ProceduralBody look={look} motion={motion} />}>
          <RealBody spec={real} motion={motion} />
        </Suspense>
      ) : (
        <ProceduralBody look={look} motion={motion} />
      )}
    </group>
  );
}
