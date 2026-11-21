import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { CAMERA_SHOTS } from "../data/cameras";
import { useCourtStore } from "../store/useCourtStore";

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

interface Pose {
  pos: THREE.Vector3;
  target: THREE.Vector3;
  fov: number;
}

const poseOf = (key: keyof typeof CAMERA_SHOTS): Pose => {
  const s = CAMERA_SHOTS[key];
  return { pos: new THREE.Vector3(...s.position), target: new THREE.Vector3(...s.target), fov: s.fov };
};

/**
 * Faol so'zlovchi o'zgarganda kamerani 1.2s ease bilan silliq o'tkazadi.
 * Ustiga yengil "qo'lda ushlangan kamera" tebranishi va sichqoncha paralaksi qo'shiladi.
 */
export function CameraRig() {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const from = useRef<Pose>(poseOf("wide"));
  const to = useRef<Pose>(poseOf("wide"));
  const base = useRef<Pose>(poseOf("wide"));
  const start = useRef(-Infinity);
  const duration = useRef(1.2);

  useEffect(() => {
    const unsub = useCourtStore.subscribe((s, prev) => {
      if (s.activeSpeaker === prev.activeSpeaker) return;
      from.current = {
        pos: base.current.pos.clone(),
        target: base.current.target.clone(),
        fov: base.current.fov,
      };
      to.current = poseOf(s.activeSpeaker);
      start.current = performance.now() / 1000;
      duration.current = Math.max(0.01, s.cameraDuration);
    });
    return unsub;
  }, []);

  useFrame((state) => {
    const now = performance.now() / 1000;
    const k = Math.min(1, (now - start.current) / duration.current);
    const e = easeInOutCubic(k);
    const b = base.current;
    b.pos.lerpVectors(from.current.pos, to.current.pos, e);
    b.target.lerpVectors(from.current.target, to.current.target, e);
    b.fov = THREE.MathUtils.lerp(from.current.fov, to.current.fov, e);

    const t = state.clock.elapsedTime;
    const shot = useCourtStore.getState().activeSpeaker;
    const wide = shot === "wide" || shot === "entrance";
    const px = state.pointer.x * (wide ? 0.35 : 0.06);
    const py = state.pointer.y * (wide ? 0.18 : 0.04);
    camera.position.set(
      b.pos.x + Math.sin(t * 0.37) * 0.03 + px,
      b.pos.y + Math.sin(t * 0.51) * 0.02 + py,
      b.pos.z + Math.cos(t * 0.29) * 0.03,
    );
    camera.lookAt(b.target);
    if (Math.abs(camera.fov - b.fov) > 0.01) {
      camera.fov = b.fov;
      camera.updateProjectionMatrix();
    }
  });

  return null;
}
