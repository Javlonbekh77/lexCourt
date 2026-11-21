import React from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../features/auth/useAuthStore';
import { useProgressStore } from '../features/progress/useProgressStore';
import { CASES } from '../data/cases';
import { CourtPage } from '../features/court/CourtPage';
import { Role, Mode, TrialResult } from '../types';

export const CourtWrapper: React.FC = () => {
  const { caseId } = useParams<{ caseId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const { user } = useAuthStore();
  const { saveTrialResult } = useProgressStore();

  const roleParam = searchParams.get('role');
  const modeParam = searchParams.get('mode');

  const role: Role = roleParam === 'defendant' ? 'defendant' : 'plaintiff';
  const mode: Mode = modeParam === 'vs_friend' ? 'vs_friend' : 'vs_ai';

  const legalCase = CASES.find((c) => c.id === caseId) || CASES[0];

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleFinish = (result: TrialResult) => {
    // Natijani progress storega saqlash
    const outcome = saveTrialResult(result, legalCase.xpReward);

    // Natijalar sahifasiga yo'naltirish
    navigate(`/result/${legalCase.id}`, {
      state: {
        result,
        outcome
      }
    });
  };

  const handleExit = () => {
    navigate(`/case/${legalCase.id}`);
  };

  return (
    <CourtPage
      legalCase={legalCase}
      role={role}
      mode={mode}
      user={user}
      onFinish={handleFinish}
      onExit={handleExit}
    />
  );
};
