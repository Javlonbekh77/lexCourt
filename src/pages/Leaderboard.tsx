import React, { useMemo } from 'react';
import { Medal, Crown } from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { useAuthStore } from '../features/auth/useAuthStore';
import { useProgressStore } from '../features/progress/useProgressStore';
import { getLevelForXp } from '../features/progress/xp';
import { LeaderboardEntry } from '../types';

// Realistic mock users for LexCourt legal simulator
const MOCK_LEADERS: Omit<LeaderboardEntry, 'rank'>[] = [
  {
    userId: 'mock-1',
    fullName: 'Shaxzod Rahimov',
    university: 'TDYU',
    course: 4,
    avatarColor: '#B88E1C',
    level: 5,
    levelTitle: 'Katta advokat',
    xp: 2450,
    wins: 14,
    totalTrials: 16
  },
  {
    userId: 'mock-2',
    fullName: 'Dilnoza Karimova',
    university: 'TDYU',
    course: 3,
    avatarColor: '#15803D',
    level: 4,
    levelTitle: 'Advokat',
    xp: 1820,
    wins: 11,
    totalTrials: 13
  },
  {
    userId: 'mock-3',
    fullName: 'Azizbek Yusupov',
    university: 'Xalqaro Islomshunoslik Akademiyasi',
    course: 3,
    avatarColor: '#0F172A',
    level: 4,
    levelTitle: 'Advokat',
    xp: 1410,
    wins: 8,
    totalTrials: 10
  },
  {
    userId: 'mock-4',
    fullName: 'Madina Boboyeva',
    university: 'TDYU',
    course: 2,
    avatarColor: '#D4AF37',
    level: 3,
    levelTitle: 'Yosh advokat',
    xp: 880,
    wins: 6,
    totalTrials: 7
  },
  {
    userId: 'mock-5',
    fullName: 'Farrux Rustamov',
    university: 'O‘zMU',
    course: 4,
    avatarColor: '#1E3A8A',
    level: 3,
    levelTitle: 'Yosh advokat',
    xp: 690,
    wins: 4,
    totalTrials: 6
  },
  {
    userId: 'mock-6',
    fullName: 'Laylo Sobirova',
    university: 'TDYU',
    course: 1,
    avatarColor: '#E3C766',
    level: 2,
    levelTitle: 'Stajyor',
    xp: 450,
    wins: 3,
    totalTrials: 5
  },
  {
    userId: 'mock-7',
    fullName: 'Bekzod Toirov',
    university: 'Xalqaro Islomshunoslik Akademiyasi',
    course: 2,
    avatarColor: '#4F9B73',
    level: 2,
    levelTitle: 'Stajyor',
    xp: 380,
    wins: 2,
    totalTrials: 4
  },
  {
    userId: 'mock-8',
    fullName: 'Umida Ergasheva',
    university: 'TDYU',
    course: 3,
    avatarColor: '#B88E1C',
    level: 2,
    levelTitle: 'Stajyor',
    xp: 260,
    wins: 2,
    totalTrials: 3
  },
  {
    userId: 'mock-9',
    fullName: 'Javohir Qosimov',
    university: 'SamDU',
    course: 2,
    avatarColor: '#64748B',
    level: 1,
    levelTitle: 'Talaba',
    xp: 150,
    wins: 1,
    totalTrials: 2
  }
];

export const Leaderboard: React.FC = () => {
  const { user } = useAuthStore();
  const { xp, stats } = useProgressStore();
  const currentLevel = getLevelForXp(xp);

  const rankingList = useMemo(() => {
    const list: LeaderboardEntry[] = MOCK_LEADERS.map((m, idx) => ({
      ...m,
      rank: idx + 1,
      isCurrentUser: false,
    }));

    if (user) {
      list.push({
        rank: 0,
        userId: user.id,
        fullName: user.fullName + ' (Siz)',
        university: user.university,
        course: user.course,
        avatarColor: user.avatarColor || '#B88E1C',
        level: currentLevel.level,
        levelTitle: currentLevel.title,
        xp,
        wins: stats.wins,
        totalTrials: stats.totalTrials,
        isCurrentUser: true,
      });
    }

    list.sort((a, b) => b.xp - a.xp);

    return list.map((item, index) => ({
      ...item,
      rank: index + 1,
    }));
  }, [user, xp, stats, currentLevel]);

  return (
    <PageShell>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 w-full text-left">
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-xs font-semibold">
            Reyting jadvali
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#0F172A]">
            Yetakchi huquqshunoslar reytingi
          </h1>
          <p className="text-xs text-[#64748B] max-w-lg mx-auto">
            O‘zbekiston yuridik oliygohlari talabalari o‘rtasidagi eng yuqori tajribaga (XP) ega yosh mutaxassislar
          </p>
        </div>

        {/* Podium for Top 3 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
          {rankingList.slice(0, 3).map((leader, index) => {
            const podiumOrder = index === 0 ? 'md:order-2' : index === 1 ? 'md:order-1' : 'md:order-3';
            const isFirst = index === 0;

            return (
              <div
                key={leader.userId}
                className={`bg-white rounded-[16px] border p-6 text-center space-y-3 relative shadow-soft ${podiumOrder} ${
                  isFirst
                    ? 'border-amber-500 shadow-card md:-translate-y-2 bg-gradient-to-b from-amber-50/40 to-white'
                    : 'border-[#E8E2D5]'
                }`}
              >
                <div className="relative w-16 h-16 mx-auto">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center font-serif text-2xl font-bold text-white shadow-soft"
                    style={{ backgroundColor: leader.avatarColor }}
                  >
                    {leader.fullName.charAt(0)}
                  </div>
                  <div className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-amber-600 text-white font-bold text-xs flex items-center justify-center shadow-sm">
                    {leader.rank}
                  </div>
                </div>

                <div>
                  <h3 className="font-serif font-bold text-lg text-[#0F172A] truncate">
                    {leader.fullName}
                  </h3>
                  <p className="text-xs text-[#64748B] truncate">
                    {leader.university} · {leader.course}-kurs
                  </p>
                </div>

                <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-50 text-amber-900 border border-amber-200">
                  {leader.levelTitle}
                </span>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[#64748B]">G‘alabalar: <strong className="text-[#0F172A]">{leader.wins}</strong></span>
                  <span className="font-bold text-amber-900 tabular-nums">{leader.xp} XP</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Full Table */}
        <div className="bg-white rounded-[16px] border border-[#E8E2D5] overflow-hidden shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF7EE] border-b border-[#E8E2D5] text-[#64748B] uppercase tracking-wider font-semibold">
                <tr>
                  <th className="px-6 py-4">O‘rin</th>
                  <th className="px-6 py-4">Foydalanuvchi</th>
                  <th className="px-6 py-4">Oliygoh / Kurs</th>
                  <th className="px-6 py-4">Daraja</th>
                  <th className="px-6 py-4 text-center">Natija (G‘alaba / Jami)</th>
                  <th className="px-6 py-4 text-right">Tajriba (XP)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rankingList.map((entry) => (
                  <tr
                    key={entry.userId}
                    className={`transition-colors ${
                      entry.isCurrentUser
                        ? 'bg-amber-50/70 font-medium'
                        : 'hover:bg-slate-50/80'
                    }`}
                  >
                    {/* Rank */}
                    <td className="px-6 py-4 font-bold tabular-nums">
                      {entry.rank === 1 ? (
                        <Crown className="w-5 h-5 text-amber-600" />
                      ) : entry.rank === 2 ? (
                        <Medal className="w-5 h-5 text-slate-400" />
                      ) : entry.rank === 3 ? (
                        <Medal className="w-5 h-5 text-amber-700" />
                      ) : (
                        <span className="text-[#64748B] text-sm">{entry.rank}</span>
                      )}
                    </td>

                    {/* User */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-white shrink-0 font-serif"
                          style={{ backgroundColor: entry.avatarColor }}
                        >
                          {entry.fullName.charAt(0)}
                        </div>
                        <div>
                          <span className={`block font-semibold ${entry.isCurrentUser ? 'text-amber-900' : 'text-[#0F172A]'}`}>
                            {entry.fullName}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* University */}
                    <td className="px-6 py-4 text-[#334155]">
                      <span>{entry.university}</span>
                      <span className="text-[#64748B] block text-[11px]">{entry.course}-kurs</span>
                    </td>

                    {/* Level */}
                    <td className="px-6 py-4">
                      <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-[#475569]">
                        {entry.levelTitle}
                      </span>
                    </td>

                    {/* Win / Total */}
                    <td className="px-6 py-4 text-center tabular-nums">
                      <span className="text-emerald-700 font-semibold">{entry.wins}</span>
                      <span className="text-[#64748B] mx-1">/</span>
                      <span className="text-[#64748B]">{entry.totalTrials}</span>
                    </td>

                    {/* XP */}
                    <td className="px-6 py-4 text-right font-bold text-amber-900 text-sm tabular-nums">
                      {entry.xp} XP
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PageShell>
  );
};
