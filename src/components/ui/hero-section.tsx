import React from 'react';
import { Link } from 'react-router-dom';
import { Scale } from 'lucide-react';

export default function HeroSection() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement | null>(null);

  // Close on ESC & click outside (mobile overlay)
  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setMenuOpen(false);
    }
    function onClickOutside(e: MouseEvent) {
      if (!menuRef.current) return;
      if (menuRef.current.contains(e.target as Node)) return;
      setMenuOpen(false);
    }

    if (menuOpen) {
      document.addEventListener('keydown', onKey);
      document.addEventListener('click', onClickOutside);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClickOutside);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <section className="w-full bg-[#FAF7EE] text-sm pb-24 relative overflow-hidden">
      {/* Soft warm ambient radial glow */}
      <div className="ambient-glow pointer-events-none absolute inset-0 z-0 h-[650px] w-full" />

      {/* Navigation */}
      <nav className="flex items-center justify-between p-4 md:px-16 lg:px-24 xl:px-32 md:py-6 w-full relative z-10 border-b border-[#E8E2D5]/70">
        <Link to="/" aria-label="LexCourt Bosh sahifa" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-[9px] bg-[#FAF7EE] border border-amber-600/30 flex items-center justify-center text-amber-700 shadow-sm">
            <Scale className="w-5 h-5" />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight text-[#0F172A]">
            LexCourt
          </span>
        </Link>

        <div
          id="menu"
          ref={menuRef}
          className={[
            'max-md:absolute max-md:top-0 max-md:left-0 max-md:transition-all max-md:duration-300 max-md:overflow-hidden max-md:h-full max-md:bg-[#FAF7EE]/95 max-md:backdrop-blur-md',
            'flex items-center gap-8 font-medium text-[#475569]',
            'max-md:flex-col max-md:justify-center',
            menuOpen ? 'max-md:w-full max-md:z-50' : 'max-md:w-0',
          ].join(' ')}
          aria-hidden={!menuOpen}
        >
          <a href="#about" className="hover:text-[#0F172A] transition-colors">Biz haqimizda</a>
          <a href="#how-it-works" className="hover:text-[#0F172A] transition-colors">Qanday ishlaydi?</a>
          <Link to="/dashboard" className="hover:text-[#0F172A] transition-colors">Keyslar xaritasi</Link>
          <Link to="/leaderboard" className="hover:text-[#0F172A] transition-colors">Reyting</Link>

          <button
            onClick={() => setMenuOpen(false)}
            className="md:hidden bg-[#0F172A] hover:bg-black text-white p-2 rounded-md aspect-square font-medium transition"
            aria-label="Menyuni yopish"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/login" className="hidden sm:inline-block font-medium text-[#334155] hover:text-[#0F172A] px-4 py-2">
            Kirish
          </Link>
          <Link to="/register">
            <button className="bg-transparent hover:bg-[#0F172A]/5 text-[#0F172A] border border-[#0F172A]/40 hover:border-[#0F172A] px-5 py-2.5 rounded-full font-medium transition">
              Ro‘yxatdan o‘tish
            </button>
          </Link>

          <button
            id="open-menu"
            onClick={() => setMenuOpen(true)}
            className="md:hidden bg-[#0F172A] text-white p-2 rounded-md aspect-square font-medium transition"
            aria-label="Menyuni ochish"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12h16" />
              <path d="M4 18h16" />
              <path d="M4 6h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Pill notification / Announcement */}
      <div className="relative z-10 flex items-center gap-2 border border-[#CBD5E1] bg-white/70 hover:border-slate-400 rounded-full w-max mx-auto px-4 py-1.5 mt-16 md:mt-20 shadow-sm text-xs text-[#334155]">
        <span className="font-semibold text-amber-800">Yangi imkoniyat</span>
        <span className="text-slate-400">·</span>
        <span>AI Sud Zali simulyatori</span>
      </div>

      {/* Hero Title matching Image 1 */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 mt-8 space-y-3">
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-[#0F172A] tracking-tight">
          LexCourt
        </h1>
        <h2 className="text-3xl md:text-5xl font-serif font-semibold text-[#1E293B] tracking-normal">
          Nazariyadan sud zaliga.
        </h2>
      </div>

      <p className="relative z-10 text-sm md:text-base mx-auto max-w-2xl text-center mt-6 px-4 text-[#475569] leading-relaxed">
        Huquqshunos talabalar uchun AI sud zalida o‘z bilimini sinash va raqiblar bilan bahslashish platformasi.
      </p>

      {/* CTAs matching Image 1 */}
      <div className="relative z-10 mx-auto w-full flex flex-col sm:flex-row items-center justify-center gap-3 mt-8 px-4">
        <Link to="/register">
          <button className="w-full sm:w-auto bg-[#0F172A] hover:bg-black text-white px-7 py-3 rounded-full font-medium transition shadow-md active:scale-98">
            Boshlash (Tekin)
          </button>
        </Link>
        <Link to="/login">
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 border border-[#B88E1C]/60 hover:bg-[#B88E1C]/10 text-[#0F172A] rounded-full px-6 py-3 font-medium transition">
            Demo hisob bilan kirish
          </button>
        </Link>
      </div>
    </section>
  );
}
