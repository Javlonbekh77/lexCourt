import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { TrialResult } from '../../types';
import { calculateXpGain, evaluateBadges, getLevelForXp, LevelInfo } from './xp';

interface SaveResultOutcome {
  xpGained: number;
  newLevel: LevelInfo;
  leveledUp: boolean;
  newBadges: string[];
}

interface ProgressState {
  xp: number;
  completedCaseIds: string[];
  history: TrialResult[];
  badges: string[]; // Badge IDs
  stats: {
    totalTrials: number;
    wins: number;
    averageScore: number;
  };
  saveTrialResult: (result: TrialResult, caseReward: number) => SaveResultOutcome;
  resetProgress: () => void;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      xp: 0,
      completedCaseIds: [],
      history: [],
      badges: [],
      stats: {
        totalTrials: 0,
        wins: 0,
        averageScore: 0,
      },

      saveTrialResult: (result: TrialResult, caseReward: number): SaveResultOutcome => {
        const state = get();
        const prevLevel = getLevelForXp(state.xp);
        const isFirstCompletion = !state.completedCaseIds.includes(result.caseId);

        // XP hisoblash
        const xpGained = calculateXpGain({
          baseXp: caseReward,
          userScores: result.userScores,
          won: result.won,
          isFirstCompletion
        });

        const newXp = state.xp + xpGained;
        const newLevel = getLevelForXp(newXp);
        const leveledUp = newLevel.level > prevLevel.level;

        // Tarix va statistika
        const updatedHistory = [result, ...state.history];
        const newTotalTrials = state.stats.totalTrials + 1;
        const newWins = state.stats.wins + (result.won ? 1 : 0);

        const currentTrialAvg = (
          result.userScores.logic +
          result.userScores.evidence +
          result.userScores.legalBasis +
          result.userScores.speech
        ) / 4;

        const newAverageScore = Number(
          ((state.stats.averageScore * state.stats.totalTrials + currentTrialAvg) / newTotalTrials).toFixed(1)
        );

        // Yangi nishonlarni aniqlash
        const newlyEarnedBadgeIds = evaluateBadges({
          existingBadgeIds: state.badges,
          totalTrials: newTotalTrials,
          totalWins: newWins,
          userScores: result.userScores,
          won: result.won
        });

        const updatedBadges = Array.from(new Set([...state.badges, ...newlyEarnedBadgeIds]));
        const updatedCompletedCaseIds = Array.from(new Set([...state.completedCaseIds, result.caseId]));

        set({
          xp: newXp,
          completedCaseIds: updatedCompletedCaseIds,
          history: updatedHistory,
          badges: updatedBadges,
          stats: {
            totalTrials: newTotalTrials,
            wins: newWins,
            averageScore: newAverageScore
          }
        });

        return {
          xpGained,
          newLevel,
          leveledUp,
          newBadges: newlyEarnedBadgeIds
        };
      },

      resetProgress: () => {
        set({
          xp: 0,
          completedCaseIds: [],
          history: [],
          badges: [],
          stats: {
            totalTrials: 0,
            wins: 0,
            averageScore: 0
          }
        });
      }
    }),
    {
      name: 'sui-generis-progress-store'
    }
  )
);
