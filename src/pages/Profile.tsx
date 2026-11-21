import React from 'react';
import { Trophy, Scale, Building2, GraduationCap, Mail, RotateCcw } from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useAuthStore } from '../features/auth/useAuthStore';
import { useProgressStore } from '../features/progress/useProgressStore';
import { ALL_BADGES, getLevelForXp } from '../features/progress/xp';
import { CASES } from '../data/cases';

export const Profile: React.FC = () => {
  const { user } = useAuthStore();
  const { xp, badges, history, stats, resetProgress } = useProgressStore();
  const currentLevel = getLevelForXp(xp);

  const xpInCurrentLevel = xp - currentLevel.minXp;
  const xpNeededForNext = currentLevel.maxXp - currentLevel.minXp;
  const progressPercent = Math.min(100, Math.round((xpInCurrentLevel / xpNeededForNext) * 100));

  return (
    <PageShell>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 w-full text-left">
        {/* User Card */}
        <div className="rounded-[20px] border border-[#E8E2D5] bg-white p-6 sm:p-8 shadow-card relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 relative z-10">
            {/* Avatar */}
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center font-serif text-3xl font-bold text-white shadow-soft shrink-0"
              style={{ backgroundColor: user?.avatarColor || '#B88E1C' }}
            >
              {user?.fullName ? user.fullName.charAt(0).toUpperCase() : 'U'}
            </div>

            {/* Info */}
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#0F172A]">
                  {user?.fullName || 'Foydalanuvchi'}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                  {currentLevel.level}-daraja: {currentLevel.title}
                </span>
              </div>

              <div className="flex flex-wrap gap-4 text-xs text-[#64748B]">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-amber-700" /> {user?.email}
                </span>
                <span className="flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-amber-700" /> {user?.university}
                </span>
                <span className="flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-amber-700" /> {user?.course}-kurs
                </span>
              </div>
            </div>
          </div>

          {/* Level Progress */}
          <div className="mt-8 pt-6 border-t border-slate-100 relative z-10">
            <div className="flex justify-between items-center text-xs mb-2">
              <span className="font-semibold text-[#0F172A]">
                Joriy martaba: <span className="text-amber-800 font-bold">{currentLevel.title}</span> ({xp} XP)
              </span>
              <span className="text-[#64748B]">
                Keyingi darajagacha: <span className="text-[#0F172A] font-semibold tabular-nums">{Math.max(0, currentLevel.maxXp - xp)} XP</span>
              </span>
            </div>
            <ProgressBar value={progressPercent} color="brass" />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-[16px] border border-[#E8E2D5] text-center p-5 shadow-soft">
            <span className="text-xs text-[#64748B] block mb-1">O‘tkazilgan sud majlislari</span>
            <span className="text-3xl font-serif font-bold text-[#0F172A] tabular-nums">
              {stats.totalTrials}
            </span>
          </div>
          <div className="bg-white rounded-[16px] border border-[#E8E2D5] text-center p-5 shadow-soft">
            <span className="text-xs text-[#64748B] block mb-1">Qozonilgan g‘alabalar</span>
            <span className="text-3xl font-serif font-bold text-emerald-700 tabular-nums">
              {stats.wins}
            </span>
          </div>
          <div className="bg-white rounded-[16px] border border-[#E8E2D5] text-center p-5 shadow-soft">
            <span className="text-xs text-[#64748B] block mb-1">O‘rtacha malaka bali</span>
            <span className="text-3xl font-serif font-bold text-amber-800 tabular-nums">
              {stats.averageScore > 0 ? stats.averageScore : '—'} / 10
            </span>
          </div>
        </div>

        {/* Badges Grid */}
        <div className="bg-white rounded-[16px] border border-[#E8E2D5] p-6 sm:p-8 space-y-6 shadow-soft">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-serif font-bold text-[#0F172A] flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-700" /> Kasbiy nishonlar va yutuqlar
              </h3>
              <p className="text-xs text-[#64748B]">
                Sud jarayonlaridagi maxsus natijalar uchun beriladigan faxriy nishonlar
              </p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-[#475569]">
              {badges.length} / {ALL_BADGES.length} ochilgan
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {ALL_BADGES.map((badge) => {
              const isUnlocked = badges.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`p-4 rounded-[14px] border transition-all text-left ${
                    isUnlocked
                      ? 'bg-amber-50/60 border-amber-300 shadow-sm'
                      : 'bg-slate-50 border-slate-200 opacity-50 grayscale'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center ${
                        isUnlocked ? 'bg-amber-600 text-white font-bold' : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      <Trophy className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#0F172A]">{badge.name}</h4>
                      <span className="text-[10px] text-amber-800 uppercase font-medium">
                        {isUnlocked ? 'Qo‘lga kiritildi' : 'Qulflangan'}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {badge.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Trial History List */}
        <div className="bg-white rounded-[16px] border border-[#E8E2D5] p-6 sm:p-8 space-y-6 shadow-soft">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-xl font-serif font-bold text-[#0F172A] flex items-center gap-2">
              <Scale className="w-5 h-5 text-amber-700" /> Sud ishlari tarixi
            </h3>
            <p className="text-xs text-[#64748B]">
              Siz ishtirok etgan barcha sud majlislari va natijalar
            </p>
          </div>

          {history.length === 0 ? (
            <div className="py-8 text-center text-xs text-[#64748B] space-y-2">
              <p>Hozircha hech qanday sud majlisi o‘tkazilmagan.</p>
              <p className="text-[#0F172A] font-medium">
                Keyslar xaritasiga o‘tib, birinchi ishingizni ko‘rib chiqing.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {history.map((trial, index) => {
                const caseItem = CASES.find((c) => c.id === trial.caseId);
                const avgScore = (
                  trial.userScores.logic +
                  trial.userScores.evidence +
                  trial.userScores.legalBasis +
                  trial.userScores.speech
                ) / 4;

                return (
                  <div
                    key={index}
                    className="p-4 rounded-[12px] bg-[#FAF7EE] border border-[#E8E2D5] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                          trial.won ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {trial.won ? 'G‘alaba' : 'Mag‘lubiyat'}
                        </span>
                        <span className="font-semibold text-[#0F172A]">
                          {caseItem?.title || trial.caseId}
                        </span>
                      </div>
                      <p className="text-[#64748B] text-[11px]">
                        Tarafingiz: {trial.role === 'plaintiff' ? 'Da’vogar' : 'Javobgar'} · {trial.mode === 'vs_ai' ? 'AI ga qarshi' : 'Do‘stga qarshi'} · {new Date(trial.finishedAt).toLocaleDateString('uz-UZ')}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <span className="text-[#64748B] block text-[10px]">O‘rtacha ball</span>
                        <span className="font-bold text-amber-900 tabular-nums">{avgScore.toFixed(1)} / 10</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Demo reset progress option */}
        <div className="pt-2 text-center">
          <button
            onClick={resetProgress}
            className="text-xs text-[#64748B] hover:text-red-700 flex items-center justify-center gap-1.5 mx-auto transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Yutuqlar va tarixni qayta o‘rnatish (Demo)</span>
          </button>
        </div>
      </div>
    </PageShell>
  );
};
