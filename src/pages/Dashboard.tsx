import React from 'react';
import { Award, Trophy, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageShell } from '../components/layout/PageShell';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useAuthStore } from '../features/auth/useAuthStore';
import { useProgressStore } from '../features/progress/useProgressStore';
import { getLevelForXp } from '../features/progress/xp';
import { GamifiedRoadmap } from '../components/game/GamifiedRoadmap';
import { CASES } from '../data/cases';

export const Dashboard: React.FC = () => {
  const { user } = useAuthStore();
  const { xp, stats, history } = useProgressStore();
  const currentLevel = getLevelForXp(xp);

  const xpInCurrentLevel = xp - currentLevel.minXp;
  const xpNeededForNext = currentLevel.maxXp - currentLevel.minXp;
  const progressPercent = Math.min(100, Math.round((xpInCurrentLevel / xpNeededForNext) * 100));

  return (
    <PageShell>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 w-full">
        {/* Top User Greeting & Stats Bar */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
            {/* User Greeting & Level */}
            <div className="space-y-1.5 text-left">
              <div className="flex items-center gap-2.5">
                <span className="text-xs text-amber-800 font-semibold tracking-wide uppercase">
                  Shaxsiy kabinet
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                  {currentLevel.level}-daraja: {currentLevel.title}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
                Xush kelibsiz, {user?.fullName || 'Hurmatli yurist'}!
              </h1>
              <p className="text-xs text-slate-500">
                {user?.university} · {user?.course}-kurs talabasi
              </p>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full md:w-auto">
              <div className="p-3.5 rounded-2xl bg-[#FAF7EE] border border-slate-200 text-center min-w-[90px]">
                <span className="block text-xl sm:text-2xl font-bold text-[#0F172A] tabular-nums">
                  {stats.totalTrials}
                </span>
                <span className="text-[11px] text-slate-500 font-medium">O‘ynalgan</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#FAF7EE] border border-slate-200 text-center min-w-[90px]">
                <span className="block text-xl sm:text-2xl font-bold text-emerald-700 tabular-nums">
                  {stats.wins}
                </span>
                <span className="text-[11px] text-slate-500 font-medium">G‘alabalar</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#FAF7EE] border border-slate-200 text-center min-w-[90px]">
                <span className="block text-xl sm:text-2xl font-bold text-amber-800 tabular-nums">
                  {stats.averageScore > 0 ? stats.averageScore : '—'}
                </span>
                <span className="text-[11px] text-slate-500 font-medium">O‘rtacha</span>
              </div>
            </div>
          </div>

          {/* XP Progress Bar to next level */}
          <div className="mt-8 pt-6 border-t border-slate-200 relative z-10 text-left">
            <div className="flex justify-between items-center text-xs mb-2">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-600" />
                <span className="font-semibold text-[#0F172A]">
                  Tajriba (XP): <span className="text-amber-800 tabular-nums font-bold">{xp}</span>
                </span>
              </div>
              <span className="text-slate-500">
                Keyingi unvongacha: <span className="text-[#0F172A] font-semibold tabular-nums">{Math.max(0, currentLevel.maxXp - xp)} XP</span>
              </span>
            </div>
            <ProgressBar value={progressPercent} showPercent color="brass" />
          </div>
        </div>

        {/* Gamified Roadmap Header & Component from media_1795247501257_42999e95.jpg */}
        <div className="space-y-6 text-left">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
                Sud amaliyoti xaritasi
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Bosqichma-bosqich ishlarni ko‘rib chiqib, advokatlik mahoratingizni oshirib boring
              </p>
            </div>
            <Link
              to="/leaderboard"
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-300 px-3.5 py-1.5 rounded-full transition-colors"
            >
              <Trophy className="w-3.5 h-3.5 text-amber-700" />
              <span>Reyting</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Gamified Interactive Roadmap */}
          <GamifiedRoadmap />
        </div>

        {/* Recent Trials History */}
        {history.length > 0 && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 text-left space-y-4">
            <h3 className="font-bold text-lg text-[#0F172A]">So‘nggi natijalar</h3>
            <div className="space-y-2">
              {history.slice(0, 3).map((item, idx) => {
                const foundCase = CASES.find((c) => c.id === item.caseId);
                const avgScore = Math.round(
                  (item.userScores.logic +
                    item.userScores.evidence +
                    item.userScores.legalBasis +
                    item.userScores.speech) /
                    4
                );
                return (
                  <div
                    key={item.caseId + '_' + idx}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs"
                  >
                    <div>
                      <span className="font-semibold text-[#0F172A] block">
                        {foundCase?.title || item.caseId}
                      </span>
                      <span className="text-slate-500">
                        Rol: {item.role === 'plaintiff' ? 'Da’vogar' : 'Javobgar'} · {new Date(item.finishedAt).toLocaleDateString('uz-UZ')}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className={`font-bold block ${item.won ? 'text-emerald-700' : 'text-red-600'}`}>
                        {item.won ? 'G‘alaba' : 'Mag‘lubiyat'} ({avgScore}/10)
                      </span>
                      <span className="text-amber-800 font-semibold">
                        +{foundCase ? Math.round(foundCase.xpReward * (avgScore / 10)) : 100} XP
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </PageShell>
  );
};
