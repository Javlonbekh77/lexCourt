import { useEffect, useRef, useState } from "react";
import { getCase } from "../../data/cases";
import { stageOf } from "../../data/procedure";
import { presentExhibit, skipCurrent, skipToVerdict, submitHuman, type HumanInput } from "../../lib/trial";
import { SIDE_LABEL, sideOwnerLabel, useCourtStore } from "../../store/useCourtStore";
import type { Side, Turn } from "../../types";
import { mmss, useCountdown } from "./useCountdown";
import { useRecorder } from "./useRecorder";

function MicLevel({ level }: { level: number }) {
  return (
    <div className="flex h-6 items-center gap-[3px]">
      {Array.from({ length: 12 }, (_, i) => {
        const h = Math.max(0.15, Math.min(1, level * (1.4 - Math.abs(i - 5.5) / 7)));
        return <span key={i} className="w-[2px] rounded-full bg-rose-300" style={{ height: `${h * 100}%` }} />;
      })}
    </div>
  );
}

/** Ingichka aylana taymer. */
function TimerRing({ left, total }: { left: number; total: number }) {
  const r = 22;
  const c = 2 * Math.PI * r;
  const danger = left <= 10;
  return (
    <div className="relative h-14 w-14 shrink-0">
      <svg viewBox="0 0 56 56" className="h-14 w-14 -rotate-90">
        <circle cx="28" cy="28" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
        <circle
          cx="28"
          cy="28"
          r={r}
          fill="none"
          stroke={danger ? "#fb7185" : "#d9b25f"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - left / total)}
          style={{ transition: "stroke-dashoffset 0.25s linear" }}
        />
      </svg>
      <span className={`absolute inset-0 grid place-items-center font-mono text-xs ${danger ? "text-rose-300" : "text-stone-200"}`}>{mmss(left)}</span>
    </div>
  );
}

/** Guvoh tanlash (o'z tomonidagi guvohlar ro'yxati). */
function WitnessPicker({ side, onPick }: { side: Side; onPick: (id: string | null) => void }) {
  const c = getCase(useCourtStore((s) => s.caseId));
  const list = c?.witnesses?.filter((w) => w.side === side) ?? [];
  return (
    <div className="glass fade-up mb-2 rounded-xl p-2">
      <p className="px-2 pt-1 pb-2 text-[11px] tracking-[0.2em] text-stone-500 uppercase">Guvoh chaqirish</p>
      <div className="grid gap-1.5 sm:grid-cols-2">
        {list.map((w) => (
          <button key={w.id} onClick={() => onPick(w.id)} className="rounded-lg border border-white/10 px-3 py-2.5 text-left transition hover:border-gold-400/60">
            <p className="text-sm text-stone-100">{w.name}</p>
            <p className="text-xs text-stone-500">{w.title}</p>
          </button>
        ))}
        <button onClick={() => onPick(null)} className="rounded-lg px-3 py-2.5 text-left text-sm text-stone-500 transition hover:text-stone-300">
          Guvoh chaqirmaslik
        </button>
      </div>
    </div>
  );
}

/** Dalil taqdim etish ro'yxati. */
function ExhibitPicker({ side, onClose }: { side: Side; onClose: () => void }) {
  const c = getCase(useCourtStore((s) => s.caseId));
  const presented = useCourtStore((s) => s.presentedExhibits);
  const list = c?.evidence.filter((e) => e.side === side || e.side === "both") ?? [];
  return (
    <div className="glass fade-up mb-2 rounded-xl p-2">
      <p className="px-2 pt-1 pb-2 text-[11px] tracking-[0.2em] text-stone-500 uppercase">Dalil taqdim etish</p>
      {list.map((e) => {
        const used = presented.includes(e.id);
        return (
          <button
            key={e.id}
            disabled={used}
            onClick={() => {
              presentExhibit(e.id, side);
              onClose();
            }}
            className="block w-full rounded-lg px-3 py-2 text-left transition hover:bg-white/5 disabled:opacity-35"
          >
            <span className="text-sm text-stone-100">{e.title}</span>
            <span className="ml-2 text-xs text-stone-500">{used ? "taqdim etilgan" : e.detail}</span>
          </button>
        );
      })}
    </div>
  );
}

const STATUS: Record<string, string> = {
  idle: "",
  ceremony: "Sud zali shakllanmoqda…",
  speaking: "Tinglang…",
  thinking: "Javob tayyorlanmoqda…",
  deliberation: "Sud maslahatxonada. Qaror tayyorlanmoqda…",
  finished: "Sud majlisi yakunlandi.",
};

function turnHint(t: Turn): string {
  if (t.kind === "callWitness") return "Guvohingizni tanlang yoki chaqirmaslikni tanlang.";
  if (t.kind === "question") return `Guvohga savol bering (${t.index}/${t.total}). Ochiq savollar bilan boshlang: "Nimani ko'rdingiz?"`;
  if (t.kind === "cross") return `Qarshi so'roq: guvohning zaif joyini oching. Yopiq savol bering.`;
  return 'Navbat sizda. Mikrofonni bosing va "Hurmatli sud!" deb boshlang.';
}

/** Pastki boshqaruv: navbat, taymer, ovoz, matn, dalillar, guvohlar. */
export function TurnControls() {
  const phase = useCourtStore((s) => s.phase);
  const stage = useCourtStore((s) => s.stage);
  const turn = useCourtStore((s) => s.turn);
  const statusText = useCourtStore((s) => s.statusText);
  const setSpeaking = useCourtStore((s) => s.setSpeaking);
  const rec = useRecorder();
  const left = useCountdown(turn?.endsAt ?? null);
  const [text, setText] = useState("");
  const [showText, setShowText] = useState(false);
  const [showExhibits, setShowExhibits] = useState(false);
  const sent = useRef(false);

  const myTurn = phase === "human_turn" && !!turn;
  const asking = myTurn && (turn.kind === "question" || turn.kind === "cross");
  const picking = myTurn && turn.kind === "callWitness";

  useEffect(() => {
    sent.current = false;
    setShowText(false);
    setShowExhibits(false);
    setText("");
  }, [turn]);

  const send = (input: HumanInput) => {
    if (sent.current) return;
    sent.current = true;
    setSpeaking(null);
    submitHuman(input);
  };

  // Vaqt tugadi → avtomatik yuborish (haqiqiy muddat bo'yicha tekshiriladi)
  useEffect(() => {
    if (!myTurn || !turn || Date.now() < turn.endsAt - 100 || sent.current) return;
    if (turn.kind === "callWitness") return send({ witnessId: null, timedOut: true });
    if (rec.recording) void rec.stop().then((r) => send({ recording: r ?? undefined, timedOut: true }));
    else if (text.trim()) send({ text: text.trim(), timedOut: true });
    else send({ timedOut: true, done: asking });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left, myTurn]);

  const onMic = async () => {
    if (!turn) return;
    if (!rec.recording) {
      await rec.start();
      setSpeaking(turn.side);
      return;
    }
    const r = await rec.stop();
    setSpeaking(null);
    if (r && r.durationMs > 600) send({ recording: r });
  };

  const onSendText = () => text.trim() && send({ text: text.trim() });

  const canSkip = stage === "debate" || stage === "closing";
  const st = stageOf(stage);
  const canTalk = myTurn && !picking;

  return (
    <div className="absolute bottom-5 left-1/2 z-20 w-[min(760px,94vw)] -translate-x-1/2">
      {picking && <WitnessPicker side={turn.side} onPick={(id) => send({ witnessId: id })} />}
      {showExhibits && canTalk && <ExhibitPicker side={turn.side} onClose={() => setShowExhibits(false)} />}

      {myTurn && (
        <p className="fade-up mb-2 text-center text-[11px] tracking-[0.25em] text-stone-400 uppercase">
          {sideOwnerLabel(turn.side)} · {SIDE_LABEL[turn.side]} vakili · {st?.title}
        </p>
      )}
      <div className={`glass flex items-center gap-4 rounded-2xl px-4 py-3 ${myTurn ? "border-gold-400/40" : ""}`}>
        {myTurn ? <TimerRing left={left} total={turn.seconds} /> : null}

        <button
          disabled={!canTalk}
          onClick={() => void onMic()}
          aria-label={rec.recording ? "Yozishni to'xtatish va yuborish" : "Ovozli xabar yozish"}
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-full transition disabled:cursor-not-allowed disabled:opacity-25 ${
            rec.recording ? "recording-pulse bg-rose-500 text-white" : "bg-gold-400 text-ink-900 hover:brightness-110"
          }`}
        >
          {rec.recording ? (
            <span className="h-4 w-4 rounded-[3px] bg-white" />
          ) : (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
              <path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-2.08A7 7 0 0 0 19 12h-2Z" />
            </svg>
          )}
        </button>

        <div className="min-w-0 flex-1">
          {rec.recording ? (
            <div className="flex items-center gap-3">
              <MicLevel level={rec.level} />
              <span className="text-xs text-stone-400">Tugatish uchun yana bosing</span>
            </div>
          ) : myTurn ? (
            <p className="text-sm text-stone-100">{turnHint(turn)}</p>
          ) : (
            <p className="flex items-center gap-2 truncate text-sm text-stone-400">
              {(phase === "thinking" || phase === "deliberation") && <span className="h-1 w-1 animate-ping rounded-full bg-gold-300" />}
              {rec.error ?? statusText ?? STATUS[phase]}
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {canTalk && (
            <>
              <button
                disabled={rec.recording}
                onClick={() => {
                  setShowExhibits((v) => !v);
                  setShowText(false);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs transition disabled:opacity-30 ${showExhibits ? "bg-gold-400 text-ink-900" : "border border-gold-400/40 text-gold-300 hover:bg-gold-400/10"}`}
              >
                Dalil
              </button>
              <button
                disabled={rec.recording}
                onClick={() => {
                  setShowText((v) => !v);
                  setShowExhibits(false);
                }}
                className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-stone-300 transition hover:border-white/30 disabled:opacity-30"
              >
                Matn
              </button>
            </>
          )}
          {asking && (
            <button
              disabled={rec.recording}
              onClick={() => send({ done: true })}
              className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-stone-300 transition hover:border-white/30 disabled:opacity-30"
            >
              Tugatish
            </button>
          )}
          {(phase === "speaking" || phase === "ceremony" || phase === "thinking") && (
            <button
              onClick={skipCurrent}
              title="Joriy gap yoki pauzani o'tkazib yuborish"
              className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-stone-300 transition hover:border-white/30"
            >
              O'tkazib yuborish ›
            </button>
          )}
          {canSkip && !myTurn && (
            <button
              disabled={phase === "deliberation"}
              onClick={skipToVerdict}
              className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-stone-400 transition hover:text-stone-200 disabled:opacity-30"
            >
              Hukm so'rash
            </button>
          )}
          {canSkip && myTurn && turn.kind === "speech" && (
            <button
              disabled={rec.recording}
              onClick={skipToVerdict}
              className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-stone-400 transition hover:text-stone-200 disabled:opacity-30"
            >
              Hukm so'rash
            </button>
          )}
        </div>
      </div>

      {showText && canTalk && (
        <div className="glass fade-up mt-2 flex gap-2 rounded-xl p-2">
          <input
            autoFocus
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onSendText()}
            placeholder={asking ? "Savolingiz…" : "Hurmatli sud! …"}
            className="flex-1 rounded-lg bg-black/30 px-3 py-2 text-sm text-stone-100 outline-none placeholder:text-stone-500 focus:ring-1 focus:ring-gold-400/60"
          />
          <button onClick={onSendText} className="rounded-lg bg-gold-400 px-4 text-sm font-semibold text-ink-900">
            Yuborish
          </button>
        </div>
      )}
    </div>
  );
}
