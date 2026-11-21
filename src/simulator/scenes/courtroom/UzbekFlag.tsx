import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { getMaterials } from "./materials";

type V3 = [number, number, number];

function star(g: CanvasRenderingContext2D, x: number, y: number, r: number) {
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * 0.42;
    g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  g.closePath();
  g.fill();
}

/** O'zbekiston Respublikasi Davlat bayrog'i (1:2) — kanvasda chiziladi. */
function flagTexture(): THREE.CanvasTexture {
  const W = 1024;
  const H = 512;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  const blue = "#0099b5";
  const green = "#1eb53a";
  const red = "#ce1126";

  // Yo'llar: moviy, qizil hoshiya, oq, qizil hoshiya, yashil
  const band = H / 3;
  const fim = H * 0.02;
  g.fillStyle = blue;
  g.fillRect(0, 0, W, band);
  g.fillStyle = "#ffffff";
  g.fillRect(0, band, W, band);
  g.fillStyle = green;
  g.fillRect(0, band * 2, W, band);
  g.fillStyle = red;
  g.fillRect(0, band - fim / 2, W, fim);
  g.fillRect(0, band * 2 - fim / 2, W, fim);

  // Yarim oy
  const cy = band / 2;
  g.fillStyle = "#ffffff";
  g.beginPath();
  g.arc(W * 0.135, cy, band * 0.34, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = blue;
  g.beginPath();
  g.arc(W * 0.155, cy, band * 0.3, 0, Math.PI * 2);
  g.fill();

  // 12 yulduz: 3 / 4 / 5 qator, o'ngga tekislangan
  g.fillStyle = "#ffffff";
  const step = band * 0.24;
  const right = W * 0.405;
  const rows = [3, 4, 5];
  rows.forEach((n, ri) => {
    const y = cy - step + ri * step;
    for (let k = 0; k < n; k++) star(g, right - k * step, y, band * 0.065);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Ustundagi, sekin hilpiragan bayroq. */
export function UzbekFlag({ position, width = 1.5, poleHeight = 3.6, direction = -1 }: { position: V3; width?: number; poleHeight?: number; direction?: 1 | -1 }) {
  const m = getMaterials();
  const height = width / 2;
  const cloth = useRef<THREE.Mesh>(null);
  const { geometry, material, base } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(width, height, 32, 12);
    // ustundan boshlanishi uchun chap qirrani x=0 ga suramiz
    geo.translate((width / 2) * direction, 0, 0);
    if (direction < 0) {
      // teksturani ko'zgu qilmaslik uchun UV ni aylantiramiz (bayroq ustunga moviy-oy tomoni bilan)
      const uv = geo.attributes.uv as THREE.BufferAttribute;
      for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
    }
    const mat = new THREE.MeshStandardMaterial({ map: flagTexture(), roughness: 0.85, side: THREE.DoubleSide });
    return { geometry: geo, material: mat, base: (geo.attributes.position.array as Float32Array).slice() };
  }, [width, height, direction]);

  useFrame(({ clock }) => {
    const pos = geometry.attributes.position as THREE.BufferAttribute;
    const t = clock.elapsedTime;
    for (let i = 0; i < pos.count; i++) {
      const x = base[i * 3];
      const y = base[i * 3 + 1];
      const d = Math.abs(x) / width; // ustundan uzoqlik 0..1
      pos.setZ(i, Math.sin(d * 7 - t * 1.6 + y * 1.5) * 0.06 * d + Math.sin(d * 3 - t * 0.9) * 0.04 * d);
      pos.setY(i, y - d * d * 0.05);
    }
    pos.needsUpdate = true;
    geometry.computeVertexNormals();
  });

  return (
    <group position={position}>
      {/* ustun */}
      <mesh position={[0, poleHeight / 2, 0]} material={m.gold} castShadow>
        <cylinderGeometry args={[0.025, 0.03, poleHeight, 12]} />
      </mesh>
      <mesh position={[0, poleHeight + 0.06, 0]} material={m.goldGlow}>
        <sphereGeometry args={[0.06, 16, 12]} />
      </mesh>
      <mesh position={[0, 0.04, 0]} material={m.woodDark} castShadow>
        <cylinderGeometry args={[0.18, 0.22, 0.08, 20]} />
      </mesh>
      {/* mato */}
      <mesh ref={cloth} geometry={geometry} material={material} position={[0, poleHeight - height / 2 - 0.08, 0]} castShadow />
    </group>
  );
}
