import * as THREE from "three";

/** Protsedural yog'och tolasi tekstura (kanvasda chiziladi). */
function woodTexture(base: string, dark: string, seed: number): THREE.CanvasTexture {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  g.fillStyle = base;
  g.fillRect(0, 0, size, size);

  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);

  for (let i = 0; i < 140; i++) {
    const y0 = rnd() * size;
    const amp = 2 + rnd() * 10;
    const freq = 0.004 + rnd() * 0.02;
    g.strokeStyle = dark;
    g.globalAlpha = 0.05 + rnd() * 0.18;
    g.lineWidth = 0.6 + rnd() * 2.4;
    g.beginPath();
    for (let x = 0; x <= size; x += 8) {
      const y = y0 + Math.sin(x * freq + i) * amp + Math.sin(x * freq * 3.1) * amp * 0.3;
      if (x === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.stroke();
  }
  // bir nechta "ko'z" (sukchak) dog'lari
  for (let i = 0; i < 4; i++) {
    const x = rnd() * size;
    const y = rnd() * size;
    const grd = g.createRadialGradient(x, y, 0, x, y, 18 + rnd() * 20);
    grd.addColorStop(0, dark);
    grd.addColorStop(1, "transparent");
    g.globalAlpha = 0.25;
    g.fillStyle = grd;
    g.fillRect(x - 40, y - 40, 80, 80);
  }
  g.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function noiseTexture(base: string, spread: number, repeat: number): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  g.fillStyle = base;
  g.fillRect(0, 0, size, size);
  const img = g.getImageData(0, 0, size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (Math.random() - 0.5) * spread;
    img.data[i] += n;
    img.data[i + 1] += n;
    img.data[i + 2] += n;
  }
  g.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

let cache: ReturnType<typeof build> | null = null;

function build() {
  const oak = woodTexture("#8a4f24", "#3d1f0b", 7);
  const oakDark = woodTexture("#6b3817", "#2a1206", 13);
  return {
    wood: new THREE.MeshStandardMaterial({ map: oak, roughness: 0.48, metalness: 0.02, color: "#ffffff" }),
    woodDark: new THREE.MeshStandardMaterial({ map: oakDark, roughness: 0.55, color: "#ffffff" }),
    woodTrim: new THREE.MeshStandardMaterial({ map: oak, roughness: 0.4, color: "#d9b08a" }),
    leather: new THREE.MeshStandardMaterial({ color: "#2b4a3f", roughness: 0.62, metalness: 0.05 }),
    wall: new THREE.MeshStandardMaterial({ map: noiseTexture("#e6dcae", 10, 6), roughness: 0.92 }),
    wallLight: new THREE.MeshStandardMaterial({ map: noiseTexture("#efe7c4", 8, 4), roughness: 0.9 }),
    carpet: new THREE.MeshStandardMaterial({ map: noiseTexture("#59645c", 26, 18), roughness: 1 }),
    ceiling: new THREE.MeshStandardMaterial({ color: "#efe6c8", roughness: 0.95 }),
    black: new THREE.MeshStandardMaterial({ color: "#121212", roughness: 0.45 }),
    chair: new THREE.MeshStandardMaterial({ color: "#151517", roughness: 0.7 }),
    metal: new THREE.MeshStandardMaterial({ color: "#2a2a2a", roughness: 0.3, metalness: 0.8 }),
    gold: new THREE.MeshStandardMaterial({ color: "#c99a3a", roughness: 0.28, metalness: 0.95 }),
    goldGlow: new THREE.MeshStandardMaterial({
      color: "#e0b45a",
      roughness: 0.3,
      metalness: 0.9,
      emissive: "#5a3a08",
      emissiveIntensity: 0.6,
    }),
    screen: new THREE.MeshStandardMaterial({ color: "#0b1622", emissive: "#3a6ea5", emissiveIntensity: 0.55 }),
    window: new THREE.MeshStandardMaterial({ color: "#fff6dc", emissive: "#fff1cc", emissiveIntensity: 1.6 }),
    paper: new THREE.MeshStandardMaterial({ color: "#f4f1e8", roughness: 0.9 }),
  };
}

export type CourtMaterials = ReturnType<typeof build>;

export function getMaterials(): CourtMaterials {
  if (!cache) cache = build();
  return cache;
}
