// src/types/index.ts
export type Role = 'plaintiff' | 'defendant';        // da'vogar | javobgar
export type Mode = 'vs_ai' | 'vs_friend';

export interface User {
  id: string;
  fullName: string;
  email: string;
  university: string;
  course: number | string; // 1-4 yoki "Magistratura"
  avatarColor: string;
  createdAt: string;
}

export interface LegalCase {
  id: string;
  order: number;
  title: string;
  legalArea: string;   // masalan: "Fuqarolik huquqi"
  difficulty: 1 | 2 | 3;
  shortDescription: string;
  facts: string;
  evidence: string[];
  parties: {
    plaintiff: string;
    defendant: string;
  };
  goals: {
    plaintiff: string;
    defendant: string;
  };
  locked: boolean;
  xpReward: number;
}

export interface TrialScores {
  logic: number;        // Mantiq (0-10)
  evidence: number;     // Dalillardan foydalanish (0-10)
  legalBasis: number;   // Huquqiy asos (0-10)
  speech: number;       // Nutq madaniyati (0-10)
}

export interface TrialResult {
  caseId: string;
  role: Role;
  mode: Mode;
  verdict: string;
  summary: string;
  tips: string[];
  userScores: TrialScores;
  opponentScores: TrialScores;
  won: boolean;
  finishedAt: string;
}

export interface CourtPageProps {
  legalCase: LegalCase;
  role: Role;
  mode: Mode;
  user: User;
  onFinish: (result: TrialResult) => void;
  onExit: () => void;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  iconName: string;
  unlockedAt?: string;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  fullName: string;
  university: string;
  course: number | string;
  avatarColor: string;
  level: number;
  levelTitle: string;
  xp: number;
  wins: number;
  totalTrials: number;
  isCurrentUser?: boolean;
}
