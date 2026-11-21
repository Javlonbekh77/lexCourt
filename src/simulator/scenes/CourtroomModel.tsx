import { useGLTF } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { MODEL_TRANSFORM } from "../data/sceneConfig";
import { assetExists as exists } from "../lib/assets";
import { ProceduralCourtroom } from "./courtroom/ProceduralCourtroom";

type SourceKind = "glb" | "splat" | "procedural";
interface Source {
  kind: SourceKind;
  url?: string;
}

const CANDIDATES = ["/models/courtroom.glb", "/models/courtroom.gltf", "/models/courtroom.spz", "/models/courtroom.ply"];

const kindOf = (url: string): SourceKind =>
  /\.(spz|ply|splat|ksplat)(\?|$)/i.test(url) ? "splat" : "glb";

function useCourtroomSource(): Source | null {
  const [src, setSrc] = useState<Source | null>(null);
  useEffect(() => {
    let alive = true;
    (async () => {
      const override = (import.meta.env.VITE_COURTROOM_URL as string | undefined)?.trim();
      const list = override ? [override, ...CANDIDATES] : CANDIDATES;
      for (const url of list) {
        if (await exists(url)) {
          if (alive) setSrc({ kind: kindOf(url), url });
          return;
        }
      }
      if (alive) setSrc({ kind: "procedural" });
    })();
    return () => {
      alive = false;
    };
  }, []);
  return src;
}

function GlbCourtroom({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    return clone;
  }, [scene]);
  return <primitive object={model} {...MODEL_TRANSFORM} />;
}

/** Gaussian splat (.spz / .ply) — @sparkjsdev/spark orqali, kerak bo'lgandagina yuklanadi. */
function SplatCourtroom({ url }: { url: string }) {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);

  useEffect(() => {
    let disposed = false;
    const added: THREE.Object3D[] = [];
    import("@sparkjsdev/spark").then(({ SparkRenderer, SplatMesh }) => {
      if (disposed) return;
      const spark = new SparkRenderer({ renderer: gl });
      const mesh = new SplatMesh({ url });
      mesh.position.set(...MODEL_TRANSFORM.position);
      mesh.rotation.set(...MODEL_TRANSFORM.rotation);
      mesh.scale.setScalar(MODEL_TRANSFORM.scale);
      scene.add(spark, mesh);
      added.push(spark, mesh);
    });
    return () => {
      disposed = true;
      added.forEach((o) => {
        scene.remove(o);
        (o as unknown as { dispose?: () => void }).dispose?.();
      });
    };
  }, [gl, scene, url]);

  return null;
}

/** Zal: GLB → Splat → protsedural (zaxira) tartibida. */
export function CourtroomModel() {
  const src = useCourtroomSource();
  if (!src) return null;
  if (src.kind === "glb" && src.url)
    return (
      <Suspense fallback={<ProceduralCourtroom />}>
        <GlbCourtroom url={src.url} />
      </Suspense>
    );
  if (src.kind === "splat" && src.url) return <SplatCourtroom url={src.url} />;
  return <ProceduralCourtroom />;
}
