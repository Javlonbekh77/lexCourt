import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

interface MergedPart {
  geometry: THREE.BufferGeometry;
  material: THREE.Material;
  castShadow: boolean;
}

/**
 * Qo'zg'almas geometriyani material bo'yicha birlashtiradi: ~1000 ta mesh → ~20 ta draw call.
 * Bolalar bir marta chiziladi, o'lchab olinadi, so'ng birlashtirilgan meshlar bilan almashtiriladi.
 */
export function StaticMerge({ children }: { children: ReactNode }) {
  const source = useRef<THREE.Group>(null);
  const [parts, setParts] = useState<MergedPart[] | null>(null);

  useLayoutEffect(() => {
    const root = source.current;
    if (!root || parts) return;
    root.updateWorldMatrix(true, true);
    const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
    const buckets = new Map<THREE.Material, { geos: THREE.BufferGeometry[]; shadow: boolean }>();

    root.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh || Array.isArray(mesh.material)) return;
      const g = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
      for (const name of Object.keys(g.attributes)) {
        if (!["position", "normal", "uv"].includes(name)) g.deleteAttribute(name);
      }
      g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, mesh.matrixWorld));
      const b = buckets.get(mesh.material) ?? { geos: [], shadow: false };
      b.geos.push(g);
      b.shadow ||= mesh.castShadow;
      buckets.set(mesh.material, b);
    });

    const out: MergedPart[] = [];
    buckets.forEach((b, material) => {
      const geometry = mergeGeometries(b.geos, false);
      b.geos.forEach((g) => g.dispose());
      if (geometry) out.push({ geometry, material, castShadow: b.shadow });
    });
    setParts(out);
  }, [parts]);

  if (parts)
    return (
      <group>
        {parts.map((p, i) => (
          <mesh key={i} geometry={p.geometry} material={p.material} castShadow={p.castShadow} receiveShadow />
        ))}
      </group>
    );

  return <group ref={source}>{children}</group>;
}
