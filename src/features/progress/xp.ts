import { Badge, TrialScores } from '../../types';

export interface LevelInfo {
  level: number;
  title: string;
  minXp: number;
  maxXp: number;
}

export const LEVELS: LevelInfo[] = [
  { level: 1, title: 'Talaba', minXp: 0, maxXp: 200 },
  { level: 2, title: 'Stajyor', minXp: 200, maxXp: 500 },
  { level: 3, title: 'Yosh advokat', minXp: 500, maxXp: 1000 },
  { level: 4, title: 'Advokat', minXp: 1000, maxXp: 2000 },
  { level: 5, title: 'Katta advokat', minXp: 2000, maxXp: 3500 },
  { level: 6, title: 'Sudya', minXp: 3500, maxXp: 10000 },
];

export const ALL_BADGES: Badge[] = [
  {
    id: 'first_trial',
    name: 'Birinchi ish',
    description: 'Birinchi sud majlisida to‘liq ishtirok etildi',
    iconName: 'Scroll'
  },
  {
    id: 'first_win',
    name: 'Birinchi g‘alaba',
    description: 'Sud zalida birinchi marta g‘alabaga erishildi',
    iconName: 'Trophy'
  },
  {
    id: 'great_orator',
    name: 'Notiq',
    description: 'Nutq madaniyati bo‘yicha 9 yoki undan yuqori ball olindi',
    iconName: 'Mic'
  },
  {
    id: 'evidence_master',
    name: 'Dalil ustasi',
    description: 'Dalillardan foydalanish mahorati 9 yoki undan yuqori baholandi',
    iconName: 'Scale'
  },
  {
    id: 'flawless_defense',
    name: 'Mukammal himoya',
    description: 'Barcha 4 mezon bo‘yicha kamida 8 balldan to‘plandi',
    iconName: 'ShieldCheck'
  }
];

export function getLevelForXp(xp: number): LevelInfo {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].minXp) {
      return LEVELS[i];
    }
  }
  return LEVELS[0];
}

export function calculateXpGain(params: {
  baseXp: number;
  userScores: TrialScores;
  won: boolean;
  isFirstCompletion: boolean;
}): number {
  const { baseXp, userScores, won, isFirstCompletion } = params;
  const avgScore = (userScores.logic + userScores.evidence + userScores.legalBasis + userScores.speech) / 4;
  
  // XP = case.xpReward × (average user score / 10), +50 bonus for a win, +20 for the first completion
  const performanceXp = Math.round(baseXp * (avgScore / 10));
  const winBonus = won ? 50 : 0;
  const firstTimeBonus = isFirstCompletion ? 20 : 0;

  return Math.max(10, performanceXp + winBonus + firstTimeBonus);
}

export function evaluateBadges(params: {
  existingBadgeIds: string[];
  totalTrials: number;
  totalWins: number;
  userScores: TrialScores;
  won: boolean;
}): string[] {
  const newBadgeIds: string[] = [];
  const { existingBadgeIds, totalTrials, totalWins, userScores, won } = params;

  // 1. Birinchi ish
  if (!existingBadgeIds.includes('first_trial') && (totalTrials >= 1)) {
    newBadgeIds.push('first_trial');
  }

  // 2. Birinchi g‘alaba
  if (!existingBadgeIds.includes('first_win') && (won || totalWins >= 1)) {
    newBadgeIds.push('first_win');
  }

  // 3. Notiq (speech >= 9)
  if (!existingBadgeIds.includes('great_orator') && userScores.speech >= 9) {
    newBadgeIds.push('great_orator');
  }

  // 4. Dalil ustasi (evidence >= 9)
  if (!existingBadgeIds.includes('evidence_master') && userScores.evidence >= 9) {
    newBadgeIds.push('evidence_master');
  }

  // 5. Mukammal himoya (all >= 8)
  if (
    !existingBadgeIds.includes('flawless_defense') &&
    userScores.logic >= 8 &&
    userScores.evidence >= 8 &&
    userScores.legalBasis >= 8 &&
    userScores.speech >= 8
  ) {
    newBadgeIds.push('flawless_defense');
  }

  return newBadgeIds;
}
