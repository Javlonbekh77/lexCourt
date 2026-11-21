import React from 'react';
import { Scale } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-[#060910] text-slate-400 py-16 px-4 sm:px-6 lg:px-8 mt-auto relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start justify-between gap-10">
        {/* Brand info */}
        <div className="space-y-3 max-w-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Scale className="w-4 h-4" />
            </div>
            <span className="font-serif text-2xl font-bold tracking-tight text-white">
              LexCourt
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Huquqshunos talabalar, advokatlikka tayyorlanuvchilar va yosh sudyalar uchun 3D AI sud simulyatori platformasi.
          </p>
        </div>

        {/* Navigation columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs">
          <div className="space-y-2.5">
            <h4 className="font-semibold text-white uppercase tracking-wider text-[11px]">Platforma</h4>
            <ul className="space-y-2">
              <li><a href="/#purpose" className="hover:text-amber-400 transition-colors">Platforma maqsadi</a></li>
              <li><a href="/#how-it-works" className="hover:text-amber-400 transition-colors">Qanday o‘ynaladi?</a></li>
              <li><Link to="/dashboard" className="hover:text-amber-400 transition-colors">Ishlar xaritasi</Link></li>
              <li><Link to="/leaderboard" className="hover:text-amber-400 transition-colors">Talabalar reytingi</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-semibold text-white uppercase tracking-wider text-[11px]">Imkoniyatlar</h4>
            <ul className="space-y-2">
              <li><a href="/#showcase" className="hover:text-amber-400 transition-colors">Ish materiallari</a></li>
              <li><a href="/#faq" className="hover:text-amber-400 transition-colors">Savol-javoblar (FAQ)</a></li>
              <li><Link to="/login" className="hover:text-amber-400 transition-colors">Demo hisob</Link></li>
              <li><Link to="/register" className="hover:text-amber-400 transition-colors">Ro‘yxatdan o‘tish</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5 col-span-2 sm:col-span-1">
            <h4 className="font-semibold text-white uppercase tracking-wider text-[11px]">Huquqiy</h4>
            <ul className="space-y-2">
              <li><span className="text-slate-500 cursor-not-allowed">Foydalanish shartlari</span></li>
              <li><span className="text-slate-500 cursor-not-allowed">Maxfiylik siyosati</span></li>
              <li><span className="text-slate-500 cursor-not-allowed">Fuqarolik kodeksi normalari</span></li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <p>© 2026 LexCourt. Barcha huquqlar himoyalangan.</p>
        <p className="flex items-center gap-1">
          <span>O‘zbekiston yuridik ta’limi uchun ishlab chiqilgan</span>
        </p>
      </div>
    </footer>
  );
};
