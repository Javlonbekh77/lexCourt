import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Scale, Lock } from 'lucide-react';
import { useProgressStore } from '../../features/progress/useProgressStore';

export interface RoadmapCase {
  id: string;
  stageNumber?: number;
  stageLabel?: string;
  title: string;
  legalArea: string;
  xpReward: number;
  locked: boolean;
  comingSoon?: boolean;
}

const ROADMAP_ITEMS: RoadmapCase[] = [
  {
    id: 'istemolchi-himoyasi',
    stageNumber: 1,
    stageLabel: '1-bosqich:',
    title: 'Nosoz texnika va iste’molchi huquqlari',
    legalArea: 'Iste’molchilar huquqi',
    xpReward: 250,
    locked: false,
  },
  {
    id: 'qarz-nizosi',
    stageNumber: 2,
    stageLabel: '2-bosqich:',
    title: 'Qaytarilmagan qarz va foizlar nizosi',
    legalArea: 'Fuqarolik huquqi',
    xpReward: 150,
    locked: true,
  },
  {
    id: 'ijara-garovi',
    stageNumber: 3,
    stageLabel: '3-bosqich:',
    title: 'Qaytarilmagan ijara depoziti nizosi',
    legalArea: 'Mulk va ijara huquqi',
    xpReward: 200,
    locked: true,
  },
  {
    id: 'mehnat-nizosi',
    stageNumber: 4,
    stageLabel: '4-bosqich:',
    title: 'Mehnat nizosi (Noqonuniy bo‘shatish)',
    legalArea: 'Mehnat huquqi',
    xpReward: 300,
    locked: true,
  },
  {
    id: 'meros-ulushi',
    stageNumber: 5,
    stageLabel: '5-bosqich:',
    title: 'Meros nizosi',
    legalArea: 'Vorislik huquqi',
    xpReward: 400,
    locked: true,
    comingSoon: true,
  },
];

interface GamifiedRoadmapProps {
  onSelectCase?: (caseId: string) => void;
  className?: string;
}

export const GamifiedRoadmap: React.FC<GamifiedRoadmapProps> = ({ onSelectCase, className = '' }) => {
  const navigate = useNavigate();
  const history = useProgressStore((s) => s.history);

  // Bosqichlar ketma-ket ochiladi: oldingi ish yutilgandan keyin keyingisi ochiladi
  const wonIds = new Set(history.filter((r) => r.won).map((r) => r.caseId));
  const items = ROADMAP_ITEMS.map((item, i) => ({
    ...item,
    locked: item.comingSoon ? true : i === 0 ? false : !wonIds.has(ROADMAP_ITEMS[i - 1].id),
  }));

  const handleStart = (item: RoadmapCase) => {
    if (item.locked) return;
    if (onSelectCase) {
      onSelectCase(item.id);
    } else {
      navigate(`/case/${item.id}`);
    }
  };

  return (
    <div className={`relative max-w-2xl mx-auto py-4 select-none ${className}`}>
      {/* Curved Dark Connecting Path behind the Coins */}
      <div className="absolute left-7 sm:left-9 top-8 bottom-12 w-1 sm:w-1.5 bg-[#1E293B] rounded-full pointer-events-none" />

      <div className="space-y-4 sm:space-y-5 relative z-10">
        {items.map((item) => {
          const isFirstUnlocked = !item.locked;
          const isMaroon = item.comingSoon;

          return (
            <div
              key={item.id}
              onClick={() => !item.locked && handleStart(item)}
              className={`relative flex items-center transition-all ${
                !item.locked
                  ? 'cursor-pointer group'
                  : 'cursor-not-allowed opacity-95'
              }`}
            >
              {/* Coin Badge on the Left */}
              <div className="relative z-20 shrink-0">
                {isFirstUnlocked ? (
                  /* 1-Stage: 3D Glowing Gold Medallion */
                  <div className="relative flex items-center justify-center">
                    {/* Glowing halo */}
                    <div className="absolute -inset-2 rounded-full bg-amber-400/50 blur-xl animate-pulse pointer-events-none" />
                    <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-full bg-gradient-to-br from-[#FFE885] via-[#F59E0B] to-[#B45309] border-[3px] border-[#FFF3B0] shadow-[0_0_25px_rgba(245,158,11,0.65)] flex items-center justify-center transform group-hover:scale-105 transition-transform">
                      <Scale className="w-7 h-7 sm:w-9 sm:h-9 text-[#78350F] stroke-[2.2]" />
                    </div>
                  </div>
                ) : isMaroon ? (
                  /* 5-Stage: Maroon / Oxblood Locked Coin */
                  <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-full bg-gradient-to-br from-[#5C161E] via-[#430F15] to-[#2B0A0E] border-2 border-[#832631] shadow-md flex items-center justify-center">
                    <Lock className="w-5 h-5 sm:w-6 sm:h-6 text-[#FCA5A5]" />
                  </div>
                ) : (
                  /* Locked Metallic Gray Coins */
                  <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-full bg-gradient-to-br from-[#94A3B8] via-[#64748B] to-[#475569] border-2 border-slate-300 shadow-md flex items-center justify-center">
                    <Lock className="w-5 h-5 sm:w-6 sm:h-6 text-white/90" />
                  </div>
                )}
              </div>

              {/* Elongated White Pill Card overlapping slightly */}
              <div
                className={`flex-1 -ml-6 sm:-ml-7 pl-9 sm:pl-11 pr-4 sm:pr-6 py-3.5 sm:py-4 rounded-2xl sm:rounded-3xl bg-white border transition-all flex items-center justify-between gap-3 shadow-sm ${
                  !item.locked
                    ? 'border-slate-200 group-hover:border-amber-400 group-hover:shadow-md'
                    : 'border-slate-200/90'
                }`}
              >
                {/* Left Text Block */}
                <div className="text-left space-y-0.5">
                  {item.stageLabel && (
                    <span className="block text-[11px] sm:text-xs font-semibold text-slate-500 leading-tight">
                      {item.stageLabel}
                    </span>
                  )}

                  <div className="flex flex-wrap items-center gap-1.5">
                    <h3 className="font-semibold text-sm sm:text-base text-[#0F172A] tracking-tight leading-snug">
                      {item.comingSoon && item.stageLabel ? `${item.stageLabel} ${item.title}` : item.title}
                    </h3>
                    {item.comingSoon && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-bold bg-[#451218] text-[#FCA5A5]">
                        Tez orada
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] sm:text-xs text-slate-500 flex items-center gap-1">
                    <span>{item.legalArea}</span>
                    {item.locked && !item.comingSoon && (
                      <Lock className="w-3 h-3 text-slate-400 inline" />
                    )}
                  </p>
                </div>

                {/* Right Action Block */}
                <div className="shrink-0 flex flex-col items-end gap-1.5 text-right">
                  <span className="text-xs sm:text-sm font-bold text-[#0F172A] tabular-nums tracking-tight">
                    +{item.xpReward} XP
                  </span>

                  {isFirstUnlocked && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStart(item);
                      }}
                      className="bg-[#0F172A] hover:bg-black text-white px-4 sm:px-5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-sm active:scale-95"
                    >
                      Boshlash
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
