import { Environment, Lightformer } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useCourtStore } from "../store/useCourtStore";
import { SEATS } from "./avatars/seats";

/** Gapirayotgan avatarni yumshoq yoritib turuvchi "sahna" chirog'i. */
function SpeakerSpot() {
  const light = useRef<THREE.SpotLight>(null);
  const target = useMemo(() => new THREE.Object3D(), []);
  const goal = useRef(new THREE.Vector3(0, 2.6, -9));

  useEffect(() => {
    light.current!.target = target;
  }, [target]);

  useFrame((_, dt) => {
    const { speaking, activeSpeaker } = useCourtStore.getState();
    const who = speaking ?? (activeSpeaker === "wide" || activeSpeaker === "entrance" ? null : activeSpeaker);
    const l = light.current!;
    if (who) goal.current.set(...SEATS[who].headWorld);
    target.position.lerp(goal.current, 1 - Math.exp(-dt * 4));
    l.position.set(target.position.x * 0.6, 7.2, target.position.z + 4.5);
    l.intensity = THREE.MathUtils.damp(l.intensity, who ? (speaking ? 140 : 70) : 0, 3, dt);
  });

  return (
    <>
      <primitive object={target} />
      <spotLight ref={light} angle={0.22} penumbra={0.9} distance={20} decay={1.6} color="#ffd9a8" intensity={0} />
    </>
  );
}

/** Iliq, kinematografik yoritish. */
export function Lighting() {
  return (
    <>
      <color attach="background" args={["#1a120b"]} />
      <fog attach="fog" args={["#3a2817", 16, 46]} />

      <hemisphereLight args={["#fff0d2", "#4a2c16", 0.75]} />
      <ambientLight intensity={0.12} color="#ffe3c0" />

      {/* asosiy (key) yorug'lik — yuqori oldi chapdan */}
      <directionalLight
        position={[-6, 13, 9]}
        intensity={2.4}
        color="#ffe2b8"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-camera-near={1}
        shadow-camera-far={40}
      />
      {/* orqa devordagi "fonar"dan tushuvchi yorug'lik */}
      <spotLight position={[0, 8.4, -10.8]} angle={0.9} penumbra={1} intensity={60} decay={1.4} distance={22} color="#fff0d0" />
      {/* osma chiroqlar */}
      {[-6, 0, 6].flatMap((z) =>
        [-4, 4].map((x) => (
          <pointLight key={`${x}-${z}`} position={[x, 7.0, z]} intensity={14} distance={13} decay={1.4} color="#ffc98a" />
        )),
      )}
      {/* sudya minbariga issiq "rim" */}
      <pointLight position={[0, 4.6, -6.2]} intensity={10} distance={8} decay={1.5} color="#ffb877" />

      <SpeakerSpot />

      {/* Lokal environment (yog'och yaltirashi uchun) — tarmoqqa bog'liq emas */}
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.2} color="#ffe7c2" position={[0, 6, -10]} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={0.8} color="#ffcf9a" position={[-8, 4, 0]} rotation-y={Math.PI / 2} scale={[20, 4, 1]} />
        <Lightformer form="rect" intensity={0.8} color="#ffcf9a" position={[8, 4, 0]} rotation-y={-Math.PI / 2} scale={[20, 4, 1]} />
        <Lightformer form="ring" intensity={1.5} color="#fff0d8" position={[0, 8, 4]} rotation-x={Math.PI / 2} scale={3} />
      </Environment>
    </>
  );
}
