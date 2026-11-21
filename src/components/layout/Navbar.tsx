import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Scale, LogOut, ArrowRight, Menu, X, Trophy, Briefcase } from 'lucide-react';
import { useAuthStore } from '../../features/auth/useAuthStore';
import { useProgressStore } from '../../features/progress/useProgressStore';
import { getLevelForXp } from '../../features/progress/xp';
import { useToast } from '../ui/Toast';

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { xp } = useProgressStore();
  const levelInfo = getLevelForXp(xp);
  const { info } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    info('Tizimdan muvaffaqiyatli chiqdingiz');
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-4 z-50 w-full px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div className="max-w-6xl mx-auto h-16 sm:h-18 rounded-full bg-[#0E1422]/85 backdrop-blur-xl border border-white/10 shadow-2xl px-5 sm:px-8 flex items-center justify-between pointer-events-auto transition-all">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white shadow-glow group-hover:scale-105 transition-transform">
            <Scale className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight text-white group-hover:text-amber-400 transition-colors">
            LexCourt
          </span>
        </Link>

        {/* Center Nav Links inspired by tesseract.marketing */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-300">
          <a href="/#purpose" className="hover:text-white transition-colors">
            Maqsad
          </a>
          <a href="/#how-it-works" className="hover:text-white transition-colors">
            Qanday o‘ynaladi?
          </a>
          <Link
            to="/dashboard"
            className={`hover:text-white transition-colors flex items-center gap-1.5 ${
              isActive('/dashboard') ? 'text-amber-400 font-semibold' : ''
            }`}
          >
            <Briefcase className="w-3.5 h-3.5 text-amber-500" />
            Keyslar
          </Link>
          <Link
            to="/leaderboard"
            className={`hover:text-white transition-colors flex items-center gap-1.5 ${
              isActive('/leaderboard') ? 'text-amber-400 font-semibold' : ''
            }`}
          >
            <Trophy className="w-3.5 h-3.5 text-amber-500" />
            Reyting
          </Link>
          <a href="/#faq" className="hover:text-white transition-colors">
            FAQ
          </a>
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated && user ? (
            <div className="flex items-center gap-2.5">
              <Link
                to="/profile"
                className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-xs"
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] text-white shadow-inner font-serif"
                  style={{ backgroundColor: user.avatarColor || '#F59E0B' }}
                >
                  {user.fullName.charAt(0).toUpperCase()}
                </div>
                <div className="text-left">
                  <span className="font-medium text-white truncate max-w-[110px] block">
                    {user.fullName}
                  </span>
                  <span className="text-[10px] text-amber-400 block -mt-0.5">
                    {levelInfo.title} · {xp} XP
                  </span>
                </div>
              </Link>

              <button
                onClick={handleLogout}
                className="p-2 rounded-full text-slate-400 hover:text-red-400 hover:bg-white/5 transition-colors"
                title="Tizimdan chiqish"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="text-xs font-medium text-slate-300 hover:text-white px-3 py-1.5 transition-colors"
              >
                Kirish
              </Link>
              <Link to="/register">
                <button className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-[#080C14] px-5 py-2 rounded-full text-xs font-bold transition-all shadow-glow hover:shadow-glow-lg flex items-center gap-1.5 active:scale-95">
                  <span>Sudga kirish</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-white hover:bg-white/5 rounded-full"
          aria-label="Menyu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 p-5 rounded-[20px] bg-[#0E1422]/95 backdrop-blur-xl border border-white/10 shadow-2xl space-y-4 pointer-events-auto text-sm">
          <nav className="flex flex-col space-y-2.5 text-slate-300">
            <a
              href="/#purpose"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-white/5"
            >
              Maqsad
            </a>
            <a
              href="/#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-white/5"
            >
              Qanday o‘ynaladi?
            </a>
            <Link
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-white/5 flex items-center gap-2"
            >
              <Briefcase className="w-4 h-4 text-amber-500" />
              Keyslar xaritasi
            </Link>
            <Link
              to="/leaderboard"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-white/5 flex items-center gap-2"
            >
              <Trophy className="w-4 h-4 text-amber-500" />
              Reyting
            </Link>
            <a
              href="/#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-white/5"
            >
              FAQ (Savol-javob)
            </a>
          </nav>

          <div className="pt-3 border-t border-white/10">
            {isAuthenticated && user ? (
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white text-xs">{user.fullName}</p>
                  <p className="text-[11px] text-amber-400">{levelInfo.title} · {xp} XP</p>
                </div>
                <button
                  onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                  className="px-3 py-1.5 text-xs text-red-400 bg-red-950/40 border border-red-500/20 rounded-full"
                >
                  Chiqish
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <Link to="/login" className="flex-1" onClick={() => setMobileMenuOpen(false)}>
                  <button className="w-full py-2.5 text-xs font-semibold rounded-full border border-white/20 text-white bg-white/5">
                    Kirish
                  </button>
                </Link>
                <Link to="/register" className="flex-1" onClick={() => setMobileMenuOpen(false)}>
                  <button className="w-full py-2.5 text-xs font-bold rounded-full bg-amber-500 text-black">
                    Ro‘yxatdan o‘tish
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
