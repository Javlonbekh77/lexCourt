import React, { Suspense, lazy, useMemo } from 'react';
import { Scale, RefreshCw, LogOut } from 'lucide-react';
import { CourtPageProps } from '../../types';
import { resolveSimCase, toSimMode, toTrialResult } from '../../simulator/integration/lexcourt';

/**
 * Simulyator og'ir (Three.js), shuning uchun faqat sud zaliga kirilganda yuklanadi.
 * Yuklashda tarmoq/versiya xatosi bo'lsa — bir marta qayta uriniladi.
 */
function loadSimulator() {
  return import('../../simulator/SimulatorApp').catch(
    () =>
      new Promise<typeof import('../../simulator/SimulatorApp')>((resolve, reject) =>
        setTimeout(() => import('../../simulator/SimulatorApp').then(resolve, reject), 800),
      ),
  );
}
const SimulatorApp = lazy(loadSimulator);

const CourtLoading: React.FC<{ title: string }> = ({ title }) => (
  <div className="fixed inset-0 z-50 bg-[#080C14] text-white flex flex-col items-center justify-center gap-6 select-none">
    <div className="relative w-20 h-20 flex items-center justify-center">
      <div className="absolute inset-0 rounded-full border-2 border-amber-500/20 border-t-amber-500 animate-spin" />
      <Scale className="w-8 h-8 text-amber-400" />
    </div>
    <div className="text-center space-y-1 px-6">
      <p className="text-xs uppercase tracking-widest text-amber-400">Sud zali tayyorlanmoqda</p>
      <h2 className="text-2xl font-serif font-bold">{title}</h2>
    </div>
  </div>
);

/** Sud zali yuklanmasa — foydalanuvchiga tushunarli oyna (router xato sahifasi o'rniga). */
class CourtErrorBoundary extends React.Component<
  { onExit: () => void; children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.error('Sud zali xatosi:', error);
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="fixed inset-0 z-50 bg-[#080C14] text-white flex flex-col items-center justify-center gap-5 px-6 text-center">
        <Scale className="w-10 h-10 text-amber-400" />
        <div className="space-y-1">
          <h2 className="text-2xl font-serif font-bold">Sud zalini yuklab bo‘lmadi</h2>
          <p className="text-sm text-slate-400">Internet aloqasini tekshirib, qayta urinib ko‘ring.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => window.location.reload()}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-[#080C14] text-sm font-semibold"
          >
            <RefreshCw className="w-4 h-4" /> Qayta yuklash
          </button>
          <button
            onClick={this.props.onExit}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 hover:border-white/40 text-sm"
          >
            <LogOut className="w-4 h-4" /> Ish materiallariga qaytish
          </button>
        </div>
      </div>
    );
  }
}

/** 3D Sud Zali Moduli — integratsiya shartnomasi (CourtPageProps) bo'yicha ulangan. */
export const CourtPage: React.FC<CourtPageProps> = ({ legalCase, role, mode, user, onFinish, onExit }) => {
  const simCaseId = useMemo(() => resolveSimCase(legalCase), [legalCase]);

  const embed = useMemo(
    () => ({
      caseId: simCaseId,
      side: role,
      mode: toSimMode(mode),
      playerName: user.fullName,
      onExit,
      onFinish: (verdict: Parameters<typeof toTrialResult>[0]) => onFinish(toTrialResult(verdict, legalCase, role, mode)),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [simCaseId, role, mode, legalCase.id],
  );

  return (
    <CourtErrorBoundary onExit={onExit}>
      <Suspense fallback={<CourtLoading title={legalCase.title} />}>
        <SimulatorApp embed={embed} />
      </Suspense>
    </CourtErrorBoundary>
  );
};

export default CourtPage;
