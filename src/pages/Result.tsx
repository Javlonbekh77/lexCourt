import React, { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Scale, RotateCcw, ArrowRight, Award, Trophy, CheckCircle, ShieldAlert, Sparkles, Star } from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { Modal } from '../components/ui/Modal';
import { CASES } from '../data/cases';
import { useProgressStore } from '../features/progress/useProgressStore';
import { ALL_BADGES } from '../features/progress/xp';
import { TrialResult } from '../types';

export const Result: React.FC = () => {
  const { caseId } = useParams<{ caseId: string }>();
  const location = useLocation();
  const { history } = useProgressStore();

  const legalCase = CASES.find((c) => c.id === caseId) || CASES[0];

  const stateResult: TrialResult | undefined = (location.state as any)?.result;
  const stateOutcome = (location.state as any)?.outcome;

  const result: TrialResult = stateResult || history.find((h) => h.caseId === caseId) || {
    caseId: legalCase.id,
    role: 'plaintiff',
    mode: 'vs_ai',
    verdict: "Da’vo arizasi qanoatlantirilsin. Javobgar hisobidan qarz summasi undirilsin.",
    summary: "Da’vogar o‘z talablarini qonun normalari va tilxat bilan to‘liq quvvatlay oldi.",
    tips: [
      "Huquqiy asoslar Fuqarolik kodeksiga juda muvofiq keltirildi.",
      "Nutq davomida raqib vajlariga o‘z vaqtida asosli e’tiroz bildirildi.",
      "Keyingi ishlarda dalillarning xronologik tartibiga ham e’tibor qaratish tavsiya etiladi."
    ],
    userScores: { logic: 9, evidence: 8, legalBasis: 9, speech: 8 },
    opponentScores: { logic: 7, evidence: 6, legalBasis: 7, speech: 6 },
    won: true,
    finishedAt: new Date().toISOString(),
  };

  const xpGained = stateOutcome?.xpGained || 140;
  const isLeveledUp = stateOutcome?.leveledUp || false;
  const newLevel = stateOutcome?.newLevel;
  const newlyEarnedBadges: string[] = stateOutcome?.newBadges || [];

  const [showLevelUpModal, setShowLevelUpModal] = useState(isLeveledUp);
  const [displayedXp, setDisplayedXp] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const stepTime = 30;
    const increment = Math.ceil(xpGained / (duration / stepTime));

    const timer = setInterval(() => {
      start += increment;
      if (start >= xpGained) {
        setDisplayedXp(xpGained);
        clearInterval(timer);
      } else {
        setDisplayedXp(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [xpGained]);

  const criteria = [
    { key: 'logic', name: 'Mantiq va izchillik', user: result.userScores.logic, opp: result.opponentScores.logic },
    { key: 'evidence', name: 'Dalillardan foydalanish', user: result.userScores.evidence, opp: result.opponentScores.evidence },
    { key: 'legalBasis', name: 'Huquqiy asos', user: result.userScores.legalBasis, opp: result.opponentScores.legalBasis },
    { key: 'speech', name: 'Nutq madaniyati va notiqlik', user: result.userScores.speech, opp: result.opponentScores.speech },
  ];

  return (
    <PageShell>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 w-full text-left">
        {/* Status Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className={`p-6 rounded-[20px] border text-center relative overflow-hidden ${
            result.won
              ? 'bg-emerald-50 border-emerald-200 text-emerald-950 shadow-soft'
              : 'bg-red-50 border-red-200 text-red-950 shadow-soft'
          }`}
        >
          <div className="flex flex-col items-center gap-2">
            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center ${
                result.won ? 'bg-emerald-600 text-white' : 'bg-red-700 text-white'
              }`}
            >
              {result.won ? <Trophy className="w-8 h-8" /> : <ShieldAlert className="w-8 h-8" />}
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-[#0F172A]">
              {result.won ? "G‘alaba qozonildi!" : "Sud qarori qabul qilindi"}
            </h1>
            <p className="text-xs text-[#64748B]">
              {legalCase.title} · {result.role === 'plaintiff' ? 'Da’vogar sifatida' : 'Javobgar sifatida'}
            </p>
          </div>

          {/* XP Gained Display */}
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E8E2D5] shadow-sm">
            <Sparkles className="w-4 h-4 text-amber-700" />
            <span className="text-sm font-semibold text-[#0F172A] tabular-nums">
              +{displayedXp} XP to‘plandi!
            </span>
          </div>
        </motion.div>

        {/* Newly Unlocked Badges */}
        {newlyEarnedBadges.length > 0 && (
          <div className="p-4 rounded-[14px] bg-amber-50 border border-amber-200 text-center space-y-2">
            <span className="text-xs uppercase font-bold text-amber-900 tracking-wider flex items-center justify-center gap-1.5">
              <Star className="w-4 h-4 fill-amber-600 text-amber-600" /> Yangi nishon qo‘lga kiritildi!
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {newlyEarnedBadges.map((badgeId) => {
                const b = ALL_BADGES.find((item) => item.id === badgeId);
                return (
                  <span key={badgeId} className="px-3 py-1 rounded-full bg-white border border-amber-300 text-xs font-semibold text-amber-900">
                    {b?.name || badgeId}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* Official Court Decision Document */}
        <div className="bg-white rounded-[16px] border border-amber-600/30 p-6 sm:p-10 text-[#0F172A] space-y-6 relative shadow-card">
          {/* Stamp */}
          <div className="absolute right-6 top-6 sm:right-10 sm:top-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-amber-700/30 flex flex-col items-center justify-center text-amber-900/40 pointer-events-none select-none transform rotate-12">
            <Scale className="w-8 h-8 mb-0.5" />
            <span className="text-[8px] font-bold tracking-widest uppercase">O‘zbekiston</span>
            <span className="text-[7px] font-bold uppercase">Sud Muhri</span>
          </div>

          {/* Verdict Header */}
          <div className="border-b border-slate-200 pb-4 text-center space-y-1">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#64748B]">
              O‘zbekiston Respublikasi nomidan
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0F172A] tracking-wider">
              HAL QILUV QARORI
            </h2>
            <p className="text-xs text-[#64748B]">
              Ish № 2-{legalCase.order}/2026 · Toshkent shahri
            </p>
          </div>

          {/* Verdict Body */}
          <div className="space-y-3 text-justify text-sm leading-relaxed text-[#334155]">
            <p className="font-serif font-semibold text-base text-[#0F172A]">
              Sud majlisi yakunlariga ko‘ra aniqlangan xulosalar:
            </p>
            <p className="italic">
              «{result.summary}»
            </p>
            <div className="p-4 rounded-[12px] bg-[#FAF7EE] border border-[#E8E2D5] font-semibold text-[#0F172A] text-center text-base font-serif">
              QAROR QILINDI: {result.verdict}
            </div>
          </div>
        </div>

        {/* Score Comparison */}
        <div className="bg-white rounded-[16px] border border-[#E8E2D5] p-6 sm:p-8 space-y-6 shadow-soft">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-xl font-serif font-bold text-[#0F172A] flex items-center gap-2">
              <Scale className="w-5 h-5 text-amber-700" /> Mezonlar bo‘yicha baholash
            </h3>
            <div className="flex items-center gap-4 text-xs font-medium">
              <span className="flex items-center gap-1.5 text-amber-900">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-600 inline-block" /> Siz
              </span>
              <span className="flex items-center gap-1.5 text-[#64748B]">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block" /> Raqib
              </span>
            </div>
          </div>

          <div className="space-y-5">
            {criteria.map((cr) => (
              <div key={cr.key} className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-medium text-[#1E293B]">{cr.name}</span>
                  <div className="flex items-center gap-3 tabular-nums text-xs">
                    <span className="text-amber-900 font-bold">{cr.user} / 10</span>
                    <span className="text-slate-400">vs</span>
                    <span className="text-[#64748B]">{cr.opp} / 10</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="h-2.5 w-full bg-[#FAF7EE] rounded-full overflow-hidden border border-slate-200">
                    <div
                      className="h-full bg-amber-600 transition-all duration-700 ease-out rounded-full"
                      style={{ width: `${(cr.user / 10) * 100}%` }}
                    />
                  </div>
                  <div className="h-1.5 w-full bg-[#FAF7EE] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-300 transition-all duration-700 ease-out rounded-full"
                      style={{ width: `${(cr.opp / 10) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sudyaning maslahatlari */}
        <div className="bg-white rounded-[16px] border border-[#E8E2D5] p-6 sm:p-8 space-y-4 shadow-soft">
          <h3 className="text-xl font-serif font-bold text-[#0F172A] flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-700" /> Sudyaning maslahatlari
          </h3>
          <ul className="space-y-2.5">
            {result.tips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-[#475569] leading-relaxed">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link to={`/case/${legalCase.id}`} className="w-full sm:w-auto">
            <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3 rounded-full border border-slate-300 hover:bg-slate-100 text-[#0F172A] text-sm font-medium transition bg-white shadow-sm">
              <RotateCcw className="w-4 h-4" />
              <span>Qayta o‘ynash</span>
            </button>
          </Link>

          <Link to="/dashboard" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#0F172A] hover:bg-black text-white text-sm font-medium transition shadow-md">
              <span>Keyslar xaritasiga qaytish</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </div>

      {/* Level-Up Modal */}
      {isLeveledUp && newLevel && (
        <Modal
          isOpen={showLevelUpModal}
          onClose={() => setShowLevelUpModal(false)}
          title="Tabriklaymiz! Yangi unvon!"
        >
          <div className="text-center space-y-4 py-4">
            <div className="w-20 h-20 mx-auto rounded-full bg-amber-50 border-2 border-amber-600 flex items-center justify-center text-amber-800 shadow-soft">
              <Trophy className="w-10 h-10 animate-bounce" />
            </div>
            <h4 className="text-2xl font-serif font-bold text-[#0F172A]">
              {newLevel.level}-daraja: «{newLevel.title}»
            </h4>
            <p className="text-xs text-[#64748B] leading-relaxed max-w-sm mx-auto">
              Sud amaliyotida to‘plagan tajribangiz (XP) orqali yuridik martabangiz oshdi. Yangi keyslarni ochishda davom eting!
            </p>
            <div className="pt-2">
              <button
                onClick={() => setShowLevelUpModal(false)}
                className="bg-[#0F172A] text-white px-6 py-2.5 rounded-full text-sm font-medium"
              >
                Davom etish
              </button>
            </div>
          </div>
        </Modal>
      )}
    </PageShell>
  );
};
