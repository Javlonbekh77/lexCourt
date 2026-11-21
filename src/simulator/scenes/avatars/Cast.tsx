import { useEffect } from "react";
import { getCase, getWitness } from "../../data/cases";
import { AUDIENCE_AVATARS, LOOKS, ROLE_AVATAR, WITNESS_AVATARS, audienceLook, type CastKey } from "../../data/avatars";
import { useCourtStore } from "../../store/useCourtStore";
import { Avatar } from "./Avatar";
import { preloadAvatar } from "./RigBody";
import { AUDIENCE, SEATS } from "./seats";

/** Sud ishtirokchilari, guvoh va tomoshabinlar (Renderpeople skan qilingan odamlar). */
export function Cast() {
  const mode = useCourtStore((s) => s.mode);
  const caseId = useCourtStore((s) => s.caseId);
  const witnessId = useCourtStore((s) => s.witnessId);
  const defKey: CastKey = mode === "ai" ? "defendant" : "defendantFriend";
  const witness = getWitness(getCase(caseId), witnessId);

  // Ish tanlanganda guvohlar modellarini oldindan yuklab qo'yamiz
  useEffect(() => {
    getCase(caseId)?.witnesses?.forEach((w) => {
      const spec = WITNESS_AVATARS[w.avatar];
      if (spec) preloadAvatar(spec);
    });
  }, [caseId]);

  return (
    <group>
      {(["judge", "clerk", "plaintiff"] as const).map((r) => (
        <Avatar key={r} role={r} postureKey={r} {...SEATS[r]} look={LOOKS[r]} real={ROLE_AVATAR[r]} />
      ))}
      <Avatar key={defKey} role="defendant" postureKey="defendant" {...SEATS.defendant} look={LOOKS[defKey]} real={ROLE_AVATAR[defKey]} />
      {witness && (
        <Avatar
          key={witness.id}
          role="witness"
          postureKey="witness"
          {...SEATS.witness}
          look={audienceLook(witness.id.length)}
          real={WITNESS_AVATARS[witness.avatar]}
        />
      )}
      {AUDIENCE.map((a) => (
        <Avatar
          key={a.seed}
          postureKey="audience"
          position={a.position}
          rotationY={Math.PI}
          look={audienceLook(a.seed)}
          real={AUDIENCE_AVATARS[a.seed % AUDIENCE_AVATARS.length]}
          seed={a.seed}
        />
      ))}
    </group>
  );
}
