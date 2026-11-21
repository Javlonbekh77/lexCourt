import { Architecture } from "./Architecture";
import { ClerkDesk, CounselTable, Lectern, Microphone, OfficeChair, SpeakerPole, WallTv, WaterCup, WitnessStand } from "./Furniture";
import { Gallery } from "./Gallery";
import { JudgeBench } from "./JudgeBench";
import { StaticMerge } from "./StaticMerge";

function CounselArea({ side }: { side: -1 | 1 }) {
  const x = 3.2 * side;
  return (
    <group>
      <CounselTable position={[x, 0, -2.6]} rotationY={-side * 0.06} />
      <Lectern position={[x, 0.79, -2.55]} rotationY={Math.PI} />
      <Microphone position={[x + 0.55 * side, 0.79, -2.45]} rotationY={Math.PI - side * 0.3} />
      <Microphone position={[x - 1.1 * side, 0.79, -2.45]} rotationY={Math.PI} />
      <WaterCup position={[x - 0.9 * side, 0.79, -2.25]} />
      <OfficeChair position={[x, 0, -1.42]} rotationY={Math.PI - side * 0.12} />
      <OfficeChair position={[x - 1.4 * side, 0, -1.3]} rotationY={Math.PI + side * 0.3} />
    </group>
  );
}

/**
 * Asset bo'lmaganda ishlatiladigan, kod bilan qurilgan klassik sud zali.
 * Rasmdagi zal ilhomida: iliq eman, yashil charm stollar, baland minbar va gerb.
 */
export function ProceduralCourtroom() {
  // Statik geometriya — bir marta quriladi va birlashtiriladi
  return (
    <StaticMerge>
      <group>
        <Architecture />
        <JudgeBench />
        <ClerkDesk />
        <CounselArea side={-1} />
        <CounselArea side={1} />
        <Gallery />
        <SpeakerPole position={[-4.4, 0.92, -10.9]} />
        <SpeakerPole position={[4.4, 0.92, -10.9]} />
        <WallTv position={[8.9, 4.0, -7.0]} />
        <WitnessStand />
      </group>
    </StaticMerge>
  );
}
