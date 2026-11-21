import { AdaptiveDpr, Preload } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { CAMERA_SHOTS } from "../data/cameras";
import { Cast } from "./avatars/Cast";
import { CameraRig } from "./CameraRig";
import { CourtroomModel } from "./CourtroomModel";
import { Effects } from "./Effects";
import { Lighting } from "./Lighting";
import { UzbekFlag } from "./courtroom/UzbekFlag";

/** 3D sud zali sahnasi. */
export function Courtroom() {
  const wide = CAMERA_SHOTS.wide;
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      gl={{ antialias: false, powerPreference: "high-performance" }}
      camera={{ position: wide.position, fov: wide.fov, near: 0.1, far: 80 }}
      onCreated={(s) => {
        if (import.meta.env.DEV) (window as unknown as { __r3f: unknown }).__r3f = s;
      }}
    >
      <Suspense fallback={null}>
        <Lighting />
        <CourtroomModel />
        {/* Sudya orqasidagi davlat bayrog'i */}
        <UzbekFlag position={[-1.95, 0.95, -10.85]} width={1.5} poleHeight={3.4} direction={-1} />
        <Cast />
        <Effects />
        <Preload all />
      </Suspense>
      <CameraRig />
      <AdaptiveDpr pixelated={false} />
    </Canvas>
  );
}
