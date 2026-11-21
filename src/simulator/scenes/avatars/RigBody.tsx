import { useGLTF, useTexture } from "@react-three/drei";
import { useFrame, useLoader } from "@react-three/fiber";
import { useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader.js";
import { clone as cloneSkinned } from "three/examples/jsm/utils/SkeletonUtils.js";
import type { RealAvatar } from "../../data/avatars";
import type { Motion } from "./motion";

/* ------------------------------------------------------------------ */
/*  Rig aniqlash: Renderpeople / Mixamo / Avaturn / UE / VRM nomlari    */
/* ------------------------------------------------------------------ */

const BONE_NAMES = {
  hips: ["hips", "pelvis", "hip"],
  neck: ["neck"],
  head: ["head"],
  jaw: ["jaw"],
  lUpLeg: ["leftupleg", "leftupperleg", "leftthigh", "thighl", "upperlegl"],
  lLeg: ["leftleg", "leftlowerleg", "leftshin", "leftcalf", "calfl", "lowerlegl"],
  lFoot: ["leftfoot", "footl"],
  rUpLeg: ["rightupleg", "rightupperleg", "rightthigh", "thighr", "upperlegr"],
  rLeg: ["rightleg", "rightlowerleg", "rightshin", "rightcalf", "calfr", "lowerlegr"],
  rFoot: ["rightfoot", "footr"],
  lArm: ["leftarm", "leftupperarm", "upperarml"],
  lFore: ["leftforearm", "leftlowerarm", "lowerarml"],
  lHand: ["lefthand", "handl"],
  rArm: ["rightarm", "rightupperarm", "upperarmr"],
  rFore: ["rightforearm", "rightlowerarm", "lowerarmr"],
  rHand: ["righthand", "handr"],
} as const;

type BoneKey = keyof typeof BONE_NAMES;
type Rig = Partial<Record<BoneKey, THREE.Bone>>;

const norm = (n: string) =>
  n.toLowerCase().replace(/mixamorig\d*/g, "").replace(/^(jbip|bip\d*|cc_base_)/, "").replace(/[^a-z]/g, "");

/** Nomning variantlari: to'liq, oxirgi 2 bo'lak, oxirgi bo'lak ("rp_sophia_..._upperleg_l" → "upperlegl"). */
function nameVariants(raw: string): string[] {
  const parts = raw.split(/[_:.\s|]+/).filter(Boolean);
  return [norm(raw), norm(parts.slice(-2).join("")), norm(parts.slice(-1).join(""))];
}

function findRig(root: THREE.Object3D): Rig {
  const rig: Rig = {};
  root.traverse((o) => {
    if (!(o as THREE.Bone).isBone) return;
    const variants = nameVariants(o.name);
    for (const key of Object.keys(BONE_NAMES) as BoneKey[]) {
      if (rig[key]) continue;
      if (variants.some((v) => (BONE_NAMES[key] as readonly string[]).includes(v))) rig[key] = o as THREE.Bone;
    }
  });
  return rig;
}

const JAW_MORPHS = ["jawOpen", "mouthOpen", "viseme_aa", "viseme_O", "MouthOpen"];
const BLINK_MORPHS = ["eyeBlinkLeft", "eyeBlinkRight", "eyesClosed", "eyeBlink_L", "eyeBlink_R", "Blink"];

interface MorphSlot {
  mesh: THREE.Mesh;
  index: number;
}

function findMorphs(root: THREE.Object3D, names: string[]): MorphSlot[] {
  const out: MorphSlot[] = [];
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    const dict = mesh.morphTargetDictionary;
    if (!dict || !mesh.morphTargetInfluences) return;
    for (const n of names) if (dict[n] !== undefined) out.push({ mesh, index: dict[n] });
  });
  return out;
}

/* ------------------------------------------------------------------ */
/*  Suyakni dunyo yo'nalishi bo'yicha burish (har qanday rig uchun)      */
/* ------------------------------------------------------------------ */

const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _bq = new THREE.Quaternion();
const _pq = new THREE.Quaternion();
const _dir = new THREE.Vector3();

function aimBone(bone: THREE.Bone | undefined, child: THREE.Bone | undefined, dirWorld: THREE.Vector3) {
  if (!bone || !child || !bone.parent) return;
  bone.getWorldPosition(_a);
  child.getWorldPosition(_b);
  const cur = _b.sub(_a);
  if (cur.lengthSq() < 1e-10) return;
  _q.setFromUnitVectors(cur.normalize(), _dir.copy(dirWorld).normalize());
  bone.getWorldQuaternion(_bq);
  bone.parent.getWorldQuaternion(_pq);
  bone.quaternion.copy(_pq.invert().multiply(_q.multiply(_bq)));
  bone.updateMatrixWorld(true);
}

function rotateBoneWorld(bone: THREE.Bone | undefined, qWorld: THREE.Quaternion) {
  if (!bone || !bone.parent) return;
  bone.getWorldQuaternion(_bq);
  bone.parent.getWorldQuaternion(_pq);
  bone.quaternion.copy(_pq.invert().multiply(_q.copy(qWorld).multiply(_bq)));
  bone.updateMatrixWorld(true);
}

/* ------------------------------------------------------------------ */
/*  Sudya mantiyasi: suyaklar orasida cho'zilgan qora "trubkalar"       */
/* ------------------------------------------------------------------ */

const ROBE_MAT = new THREE.MeshStandardMaterial({ color: "#0e0e12", roughness: 0.82, side: THREE.DoubleSide });
const UP = new THREE.Vector3(0, 1, 0);

interface TubeSpec {
  from: BoneKey;
  to: BoneKey | "floor";
  rTop: number;
  rBottom: number;
  extend?: number;
}

const ROBE: TubeSpec[] = [
  { from: "neck", to: "hips", rTop: 0.2, rBottom: 0.24, extend: 0.06 },
  { from: "hips", to: "floor", rTop: 0.25, rBottom: 0.34 },
  { from: "lArm", to: "lFore", rTop: 0.075, rBottom: 0.08, extend: 0.03 },
  { from: "rArm", to: "rFore", rTop: 0.075, rBottom: 0.08, extend: 0.03 },
  { from: "lFore", to: "lHand", rTop: 0.075, rBottom: 0.1 },
  { from: "rFore", to: "rHand", rTop: 0.075, rBottom: 0.1 },
];

function Robe({ rig, holder }: { rig: Rig; holder: RefObject<THREE.Group | null> }) {
  const tubes = useRef<(THREE.Mesh | null)[]>([]);
  const geos = useMemo(() => ROBE.map((t) => new THREE.CylinderGeometry(t.rTop, t.rBottom, 1, 20, 1, true)), []);
  const pa = useMemo(() => new THREE.Vector3(), []);
  const pb = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const h = holder.current;
    if (!h) return;
    ROBE.forEach((t, i) => {
      const mesh = tubes.current[i];
      const a = rig[t.from];
      if (!mesh || !a) return;
      a.getWorldPosition(pa);
      if (t.to === "floor") {
        h.getWorldPosition(pb);
        pb.set(pa.x, Math.max(pb.y + 0.08, pa.y - 1.0), pa.z);
      } else {
        const b = rig[t.to];
        if (!b) return;
        b.getWorldPosition(pb);
      }
      h.worldToLocal(pa);
      h.worldToLocal(pb);
      const dir = pb.clone().sub(pa);
      const len = dir.length() + (t.extend ?? 0) * 2;
      mesh.position.copy(pa).add(pb).multiplyScalar(0.5);
      mesh.quaternion.setFromUnitVectors(UP, dir.normalize().negate());
      mesh.scale.set(1, Math.max(0.01, len), 1);
    });
  });

  return (
    <>
      {geos.map((g, i) => (
        <mesh key={i} ref={(m) => void (tubes.current[i] = m)} geometry={g} material={ROBE_MAT} castShadow />
      ))}
      {/* oq yoqa (jabot) */}
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Asosiy tana                                                         */
/* ------------------------------------------------------------------ */

const SEAT_HEIGHT = 0.5;

interface RigBodyProps {
  source: THREE.Object3D;
  spec: RealAvatar;
  motion: RefObject<Motion>;
}

function RigBody({ source, spec, motion }: RigBodyProps) {
  const texUrls = [spec.map, spec.normal].filter(Boolean) as string[];
  const textures = useTexture(texUrls);
  const outer = useRef<THREE.Group>(null);
  const holder = useRef<THREE.Group>(null);

  const setup = useMemo(() => {
    const model = cloneSkinned(source);

    // Materiallar: Phong → PBR, kichraytirilgan teksturalar bilan
    let material: THREE.MeshStandardMaterial | null = null;
    if (spec.map) {
      const [map, normal] = textures;
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = 8;
      if (normal) normal.colorSpace = THREE.NoColorSpace;
      material = new THREE.MeshStandardMaterial({
        map,
        normalMap: normal ?? null,
        normalScale: new THREE.Vector2(0.8, 0.8),
        roughness: 0.74,
        metalness: 0,
      });
    }
    model.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      if (material) mesh.material = material;
    });

    model.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(model);
    const h = box.max.y - box.min.y;
    const scale = h > 0.01 ? spec.height / h : 1;
    const rig = findRig(model);
    const bind = new Map<THREE.Bone, THREE.Quaternion>();
    Object.values(rig).forEach((b) => b && bind.set(b, b.quaternion.clone()));
    let hipY = 0.92;
    if (rig.hips) hipY = (rig.hips.getWorldPosition(new THREE.Vector3()).y - box.min.y) * scale;
    const center = box.getCenter(new THREE.Vector3());

    return {
      model,
      scale,
      footOffset: -box.min.y * scale,
      centerX: -center.x * scale,
      centerZ: -center.z * scale,
      rig,
      bind,
      hipY,
      jaw: findMorphs(model, JAW_MORPHS),
      blink: findMorphs(model, BLINK_MORPHS),
    };
  }, [source, spec, textures]);

  const v = useMemo(() => new THREE.Vector3(), []);
  const rootQ = useMemo(() => new THREE.Quaternion(), []);
  const tmpQ = useMemo(() => new THREE.Quaternion(), []);
  const euler = useMemo(() => new THREE.Euler(), []);
  const axis = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const m = motion.current;
    const g = outer.current;
    if (!m || !g) return;
    const { rig, bind } = setup;

    // 0. Bind holatga qaytarish
    bind.forEach((q, b) => b.quaternion.copy(q));

    // 1. O'tirganda tanani pastga tushirish
    const drop = Math.max(0, setup.hipY - SEAT_HEIGHT) * m.sit;
    g.position.set(setup.centerX, setup.footOffset - drop + Math.abs(Math.sin(m.walkPhase)) * 0.02 * m.walk, setup.centerZ);
    g.updateMatrixWorld(true);
    holder.current!.getWorldQuaternion(rootQ);
    const W = (x: number, y: number, z: number) => v.set(x, y, z).applyQuaternion(rootQ);

    // 2. Oyoqlar
    const swing = Math.sin(m.walkPhase) * 0.45 * m.walk;
    const thigh = (s: number) => {
      const a = (Math.PI / 2) * m.sit - s;
      return W(0, -Math.cos(a), Math.sin(a));
    };
    aimBone(rig.lUpLeg, rig.lLeg, thigh(swing));
    aimBone(rig.rUpLeg, rig.rLeg, thigh(-swing));
    const knee = (s: number) => W(0, -1, -Math.max(0, s) * 0.8 * m.walk);
    aimBone(rig.lLeg, rig.lFoot, knee(-Math.sin(m.walkPhase)));
    aimBone(rig.rLeg, rig.rFoot, knee(Math.sin(m.walkPhase)));

    // 3. Qo'llar (A/T-pozadan pastga). Avatar +Z ga qaraydi, chap tomoni +X.
    const t = m.t;
    const armSwing = Math.sin(m.walkPhase) * 0.35 * m.walk;
    const lap = m.sit * 0.8;
    aimBone(rig.lArm, rig.lFore, W(0.2, -1, 0.06 + lap * 0.45 - armSwing));
    aimBone(rig.lFore, rig.lHand, W(0.02, -1 + lap * 1.05, 0.2 + lap));
    const gx = m.gesture;
    aimBone(
      rig.rArm,
      rig.rFore,
      W(-0.2 - gx * (0.1 + Math.sin(t * 1.4) * 0.1), -1 + gx * 0.35, 0.06 + lap * 0.45 + armSwing + gx * (0.5 + Math.sin(t * 2.1) * 0.25)),
    );
    aimBone(rig.rFore, rig.rHand, W(-0.02 + gx * 0.1, -1 + lap * 1.05 + gx * (1.1 + Math.sin(t * 3.1) * 0.3), 0.2 + lap + gx * 0.8));

    // 4. Bosh va bo'yin
    euler.set(m.pitch * 0.5, m.yaw * 0.5, 0);
    tmpQ.setFromEuler(euler);
    const worldTurn = rootQ.clone().multiply(tmpQ).multiply(rootQ.clone().invert());
    rotateBoneWorld(rig.neck, worldTurn);
    rotateBoneWorld(rig.head, worldTurn);

    // 5. Jag' (lab harakati) — suyak yoki blendshape
    const open = Math.min(1, m.speak * 0.9);
    if (rig.jaw) {
      axis.set(1, 0, 0).applyQuaternion(rootQ);
      rotateBoneWorld(rig.jaw, tmpQ.setFromAxisAngle(axis, open * 0.24));
    }
    setup.jaw.forEach((s) => (s.mesh.morphTargetInfluences![s.index] = open));
    setup.blink.forEach((s) => (s.mesh.morphTargetInfluences![s.index] = m.blink ? 1 : 0));
  });

  return (
    <group ref={holder}>
      <group ref={outer} scale={setup.scale}>
        <primitive object={setup.model} />
      </group>
      {spec.robe && <Robe rig={setup.rig} holder={holder} />}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Yuklovchilar                                                        */
/* ------------------------------------------------------------------ */

const BLANK_PNG =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

/** FBX ichidagi eski (Windows) tekstura yo'llarini bo'sh rasmga yo'naltiramiz — teksturani o'zimiz beramiz. */
const fbxManager = new THREE.LoadingManager();
fbxManager.setURLModifier((url) => (/\.(jpe?g|png|tga|tiff?|bmp|psd)$/i.test(url) ? BLANK_PNG : url));

export const fbxLoaderExt = (loader: FBXLoader) => {
  loader.manager = fbxManager;
};

/** Og'ir modelni oldindan yuklab qo'yish (masalan, guvohlar). */
export function preloadAvatar(spec: RealAvatar) {
  if (/\.fbx(\?|$)/i.test(spec.url)) useLoader.preload(FBXLoader, spec.url, fbxLoaderExt);
  else useGLTF.preload(spec.url);
}

function FbxBody({ spec, motion }: { spec: RealAvatar; motion: RefObject<Motion> }) {
  const fbx = useLoader(FBXLoader, spec.url, fbxLoaderExt);
  return <RigBody source={fbx} spec={spec} motion={motion} />;
}

function GltfBody({ spec, motion }: { spec: RealAvatar; motion: RefObject<Motion> }) {
  const { scene } = useGLTF(spec.url);
  return <RigBody source={scene} spec={spec} motion={motion} />;
}

/** Realistik avatar tanasi (FBX yoki GLB). */
export function RealBody({ spec, motion }: { spec: RealAvatar; motion: RefObject<Motion> }) {
  return /\.fbx(\?|$)/i.test(spec.url) ? <FbxBody spec={spec} motion={motion} /> : <GltfBody spec={spec} motion={motion} />;
}
