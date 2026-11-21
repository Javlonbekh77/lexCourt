import { useLayoutEffect, useState } from "react";
import { DebugPanel } from "./components/ui/DebugPanel";
import { ExhibitCard } from "./components/ui/ExhibitCard";
import { LeftPanel } from "./components/ui/LeftPanel";
import { ResultScreen } from "./components/ui/ResultScreen";
import { BriefingStep } from "./components/ui/setup/BriefingStep";
import { CaseStep } from "./components/ui/setup/CaseStep";
import { ModeStep } from "./components/ui/setup/ModeStep";
import { PrepStep } from "./components/ui/setup/PrepStep";
import { RulesStep } from "./components/ui/setup/RulesStep";
import { SideStep } from "./components/ui/setup/SideStep";
import { StageTracker } from "./components/ui/StageTracker";
import { Subtitles } from "./components/ui/Subtitles";
import { TopBar } from "./components/ui/TopBar";
import { TranscriptPanel } from "./components/ui/TranscriptPanel";
import { TurnControls } from "./components/ui/TurnControls";
import { setEmbed, type EmbedConfig } from "./embed";
import { abortTrial } from "./lib/trial";
import { Courtroom } from "./scenes/Courtroom";
import "./simulator.css";
import { useCourtStore } from "./store/useCourtStore";
import type { Screen } from "./types";

const SETUP: Partial<Record<Screen, () => React.JSX.Element | null>> = {
  mode: ModeStep,
  case: CaseStep,
  briefing: BriefingStep,
  side: SideStep,
  rules: RulesStep,
  prep: PrepStep,
};

/**
 * 3D sud simulyatori.
 * embed berilsa — LexCourt ichida: ish, tomon va rejim tashqaridan keladi, tushuntirishdan boshlanadi.
 */
export default function SimulatorApp({ embed }: { embed?: EmbedConfig }) {
  const screen = useCourtStore((s) => s.screen);
  const [ready, setReady] = useState(!embed);

  useLayoutEffect(() => {
    if (!embed) return;
    setEmbed(embed);
    const s = useCourtStore.getState();
    s.resetAll();
    s.setMode(embed.mode);
    s.setCaseId(embed.caseId);
    s.setPlayerSide(embed.side);
    s.setScreen("briefing");
    setReady(true);
    return () => {
      // Sahifadan chiqilganda: ovoz, taymer va ssenariyni to'xtatish
      abortTrial();
      setEmbed(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [embed?.caseId, embed?.side, embed?.mode]);

  const Step = SETUP[screen];
  const inCourt = screen === "trial" || screen === "result";

  return (
    <main className="sim-root fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0">
        <Courtroom />
      </div>
      {ready && (
        <>
          <TopBar />
          {Step && <Step />}
          {inCourt && (
            <>
              <StageTracker />
              <LeftPanel />
              <TranscriptPanel />
              <Subtitles />
              <ExhibitCard />
              {screen === "trial" && <TurnControls />}
              {screen === "result" && <ResultScreen />}
            </>
          )}
          <DebugPanel />
        </>
      )}
    </main>
  );
}
