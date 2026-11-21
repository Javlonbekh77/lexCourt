import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Scale, Users, Shield, ArrowRight, Video, Clock, CheckCircle2, AlertTriangle, FileText } from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { Button } from '../components/ui/Button';
import { Role, Mode } from '../types';
import { CASES } from '../data/cases';

export const CaseBrief: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const legalCase = CASES.find((c) => c.id === id);

  const [selectedRole, setSelectedRole] = useState<Role>('plaintiff');
  const [selectedMode, setSelectedMode] = useState<Mode>('vs_ai');

  if (!legalCase) {
    return (
      <PageShell>
        <div className="max-w-xl mx-auto py-24 px-4 text-center space-y-4">
          <AlertTriangle className="w-12 h-12 text-red-600 mx-auto" />
          <h2 className="text-2xl font-serif font-bold text-[#0F172A]">
            Bunday ish materiallari topilmadi
          </h2>
          <p className="text-sm text-[#64748B]">
            Qidirilayotgan sud ishi mavjud emas yoki hali ochilmagan.
          </p>
          <Link to="/dashboard">
            <Button variant="outline">Ishlar xaritasiga qaytish</Button>
          </Link>
        </div>
      </PageShell>
    );
  }

  const handleEnterCourt = () => {
    navigate(`/court/${legalCase.id}?role=${selectedRole}&mode=${selectedMode}`);
  };

  return (
    <PageShell>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 w-full">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-[#64748B] text-left">
          <Link to="/dashboard" className="hover:text-[#0F172A] transition-colors">
            Ishlar xaritasi
          </Link>
          <span>/</span>
          <span className="text-[#0F172A] font-medium truncate">{legalCase.title}</span>
        </div>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-left">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-200">
                {legalCase.legalArea}
              </span>
              <span className="text-xs text-[#64748B]">
                Qiyinlik: {legalCase.difficulty === 1 ? 'Oson' : legalCase.difficulty === 2 ? 'O‘rta' : 'Murakkab'}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#0F172A]">
              {legalCase.title}
            </h1>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold w-max">
            +{legalCase.xpReward} XP mukofot
          </span>
        </div>

        {/* Official Court Document Sheet */}
        <div className="bg-white rounded-[16px] border border-amber-600/30 p-6 sm:p-10 text-[#0F172A] space-y-6 shadow-card text-left">
          <div className="border-b border-slate-200 pb-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Scale className="w-6 h-6 text-amber-800" />
              <div>
                <span className="font-serif font-bold text-lg uppercase tracking-wider text-[#0F172A] block">
                  ISH MATERIALLARI № 1-{legalCase.order}/2026
                </span>
                <span className="text-xs text-[#64748B]">
                  Fuqarolik ishlari bo‘yicha tumanlararo sudi
                </span>
              </div>
            </div>
            <span className="text-xs uppercase font-bold text-amber-900 border border-amber-200 bg-amber-50 px-3 py-1 rounded">
              Sud hujjati
            </span>
          </div>

          {/* Parties */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-[12px] bg-[#FAF7EE] border border-[#E8E2D5] text-xs">
            <div>
              <span className="font-semibold text-[#0F172A] block mb-0.5">Da’vogar tomon:</span>
              <p className="text-[#475569]">{legalCase.parties.plaintiff}</p>
            </div>
            <div>
              <span className="font-semibold text-[#0F172A] block mb-0.5">Javobgar tomon:</span>
              <p className="text-[#475569]">{legalCase.parties.defendant}</p>
            </div>
          </div>

          {/* Facts */}
          <div className="space-y-2">
            <h3 className="font-serif font-bold text-lg text-[#0F172A] flex items-center gap-2">
              <FileText className="w-4 h-4 text-amber-800" /> Ishning haqiqiy holatlari (Faktlar)
            </h3>
            <p className="text-sm leading-relaxed text-[#334155] whitespace-pre-line text-justify">
              {legalCase.facts}
            </p>
          </div>

          {/* Evidence List */}
          <div className="space-y-3">
            <h3 className="font-serif font-bold text-lg text-[#0F172A] flex items-center gap-2">
              <Shield className="w-4 h-4 text-amber-800" /> Ish bo‘yicha to‘plangan dalillar ro‘yxati
            </h3>
            <ul className="space-y-2">
              {legalCase.evidence.map((ev, idx) => (
                <li
                  key={idx}
                  className="p-3 rounded-[10px] bg-[#FAF7EE] border border-[#E8E2D5] text-xs text-[#1E293B] flex items-start gap-2.5"
                >
                  <span className="w-5 h-5 rounded-full bg-amber-200 text-amber-900 font-bold flex items-center justify-center shrink-0 text-[11px]">
                    {idx + 1}
                  </span>
                  <span className="font-medium pt-0.5">{ev}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Goals */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
            <div className="p-3.5 rounded-[10px] bg-[#FAF7EE] border border-[#E8E2D5] text-xs">
              <span className="font-semibold text-[#0F172A] block mb-1">Da’vogarning maqsadi:</span>
              <p className="text-[#475569]">{legalCase.goals.plaintiff}</p>
            </div>
            <div className="p-3.5 rounded-[10px] bg-[#FAF7EE] border border-[#E8E2D5] text-xs">
              <span className="font-semibold text-[#0F172A] block mb-1">Javobgarning maqsadi:</span>
              <p className="text-[#475569]">{legalCase.goals.defendant}</p>
            </div>
          </div>
        </div>

        {/* Configuration Section: Role Picker & Mode Picker */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {/* Role Picker */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-[#0F172A] flex items-center gap-2">
              <Users className="w-4 h-4 text-amber-700" /> 1. O‘z rolingizni tanlang
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div
                onClick={() => setSelectedRole('plaintiff')}
                className={`p-4 rounded-[14px] border text-left cursor-pointer transition-all ${
                  selectedRole === 'plaintiff'
                    ? 'border-[#0F172A] bg-white shadow-soft text-[#0F172A]'
                    : 'border-[#E8E2D5] bg-white/70 text-[#64748B] hover:border-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-serif font-bold text-lg text-[#0F172A]">Da’vogar</span>
                  {selectedRole === 'plaintiff' && <CheckCircle2 className="w-4 h-4 text-amber-700" />}
                </div>
                <p className="text-[11px] text-[#64748B]">
                  Qarzni undirishni talab qiluvchi taraf
                </p>
              </div>

              <div
                onClick={() => setSelectedRole('defendant')}
                className={`p-4 rounded-[14px] border text-left cursor-pointer transition-all ${
                  selectedRole === 'defendant'
                    ? 'border-[#0F172A] bg-white shadow-soft text-[#0F172A]'
                    : 'border-[#E8E2D5] bg-white/70 text-[#64748B] hover:border-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-serif font-bold text-lg text-[#0F172A]">Javobgar</span>
                  {selectedRole === 'defendant' && <CheckCircle2 className="w-4 h-4 text-amber-700" />}
                </div>
                <p className="text-[11px] text-[#64748B]">
                  Da’voga e’tiroz bildiruvchi taraf
                </p>
              </div>
            </div>
          </div>

          {/* Mode Picker */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-[#0F172A] flex items-center gap-2">
              <Scale className="w-4 h-4 text-amber-700" /> 2. Raqib rejimini tanlang
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div
                onClick={() => setSelectedMode('vs_ai')}
                className={`p-4 rounded-[14px] border text-left cursor-pointer transition-all ${
                  selectedMode === 'vs_ai'
                    ? 'border-[#0F172A] bg-white shadow-soft text-[#0F172A]'
                    : 'border-[#E8E2D5] bg-white/70 text-[#64748B] hover:border-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-serif font-bold text-base text-[#0F172A]">AI ga qarshi</span>
                  {selectedMode === 'vs_ai' && <CheckCircle2 className="w-4 h-4 text-amber-700" />}
                </div>
                <p className="text-[11px] text-[#64748B]">
                  AI advokat bilan bahslashish
                </p>
              </div>

              <div
                onClick={() => setSelectedMode('vs_friend')}
                className={`p-4 rounded-[14px] border text-left cursor-pointer transition-all ${
                  selectedMode === 'vs_friend'
                    ? 'border-[#0F172A] bg-white shadow-soft text-[#0F172A]'
                    : 'border-[#E8E2D5] bg-white/70 text-[#64748B] hover:border-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-serif font-bold text-base text-[#0F172A]">Do‘stga qarshi</span>
                  {selectedMode === 'vs_friend' && <CheckCircle2 className="w-4 h-4 text-amber-700" />}
                </div>
                <p className="text-[11px] text-[#64748B]">
                  Bitta qurilmada do‘st bilan navbatma-navbat
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Checklist */}
        <div className="bg-white rounded-[14px] border border-[#E8E2D5] p-5 text-left">
          <h4 className="text-xs uppercase tracking-wider font-semibold text-amber-900 mb-2.5">
            Sud majlisiga kirish oldi talablari:
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#475569]">
            <div className="flex items-center gap-2">
              <Video className="w-4 h-4 text-amber-700 shrink-0" />
              <span>Kamera va mikrofonga ruxsat bering (nutq tanish uchun)</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-700 shrink-0" />
              <span>Har bir taraf nutqi uchun 60 soniya vaqt beriladi</span>
            </div>
          </div>
        </div>

        {/* Big CTA */}
        <div className="pt-2">
          <button
            onClick={handleEnterCourt}
            className="w-full bg-[#0F172A] hover:bg-black text-white text-base font-semibold py-4 rounded-full shadow-md flex items-center justify-center gap-3 transition active:scale-98"
          >
            <span>Sud zaliga kirish ({selectedRole === 'plaintiff' ? 'Da’vogar' : 'Javobgar'} · {selectedMode === 'vs_ai' ? 'AI ga qarshi' : 'Do‘stga qarshi'})</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </PageShell>
  );
};
