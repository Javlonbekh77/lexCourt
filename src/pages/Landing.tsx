import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Scale, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Brain, 
  Trophy,
  Mic,
  Volume2,
  FileText,
  UserCheck,
  CheckCircle2,
  XCircle,
  Building2,
  Gavel
} from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import OrbitingCirclesSpotlightDemo from '../components/ui/orbiting-circles-03';
import { GamifiedRoadmap } from '../components/game/GamifiedRoadmap';
import { useAuthStore } from '../features/auth/useAuthStore';
import { useToast } from '../components/ui/Toast';

export const Landing: React.FC = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuthStore();
  const { success } = useToast();

  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeCaseTab, setActiveCaseTab] = useState<'plaintiff' | 'defendant'>('plaintiff');

  // Realistic courtroom audio / dialogue simulator state
  const [currentSpeech, setCurrentSpeech] = useState(0);

  const trialDialogue = [
    {
      speaker: 'Sudya (AI)',
      role: 'judge',
      text: 'Sud majlisi ochiq deb e’lon qilinadi. Bobur Karimovning Sardor Alimovga nisbatan 25 000 000 so‘m qarz va foizlarni undirish to‘g‘risidagi da’vosi ko‘rib chiqiladi. Da’vogar vakili, so‘z sizga (60 soniya).',
      badge: 'Sudya',
      color: 'text-amber-400 border-amber-400/30 bg-amber-400/10'
    },
    {
      speaker: 'Da’vogar (Talaba)',
      role: 'plaintiff',
      text: 'Hurmatli sud! 2024-yil 15-mart kuni javobgarga 25 000 000 so‘m naqd berilgan. 1-dalil — qo‘lda yozilgan tilxat va bank hisobidan pul yechilgani haqidagi kvitansiyani taqdim etamiz. Qarz qaytarilmadi, da’vomiz to‘liq qanoatlantirilsin!',
      badge: 'Sizning nutqingiz',
      color: 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10'
    },
    {
      speaker: 'AI Advokat (Javobgar)',
      role: 'opponent',
      text: 'Hurmatli sud, e’tiroz bildiraman! Da’vogar tilxatdagi imzo himoyamdagi shaxsga tegishli ekanini sud-xattoshlik ekspertizasisiz isbotlay olmaydi. Qolaversa, mablag‘ning 10 000 000 so‘mi naqd qaytarilgan, da’vo asossiz!',
      badge: 'AI Raqib raddiyasi',
      color: 'text-red-400 border-red-400/30 bg-red-400/10'
    },
    {
      speaker: 'AI Sudya — Yakuniy Hukm',
      role: 'verdict',
      text: 'HAL QILUV QARORI: Da’vo arizasi to‘liq qanoatlantirilsin. Bank to‘lov kvitansiyasi va Telegram tan olinish xabarlari asosida javobgardan 25 000 000 so‘m undirilsin. Talaba ritorikasi va dalillar zanjiri: 9.2 / 10 ball.',
      badge: 'Hal qiluv qarori',
      color: 'text-amber-400 border-amber-400/40 bg-amber-500/20'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSpeech((prev) => (prev + 1) % trialDialogue.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [trialDialogue.length]);

  const handleDemoLogin = async () => {
    try {
      await login({ email: 'demo@lexcourt.uz', password: 'demo12345' });
      success('Demo hisob bilan tizimga kirdingiz!');
      navigate('/dashboard');
    } catch {
      navigate('/login');
    }
  };

  const faqs = [
    {
      q: "AI sudya nutq va dalillarni qanday baholaydi?",
      a: "AI sudya O‘zbekiston Respublikasi Fuqarolik kodeksining tegishli normalariga tayanadi. U 4 ta qat’iy mezon bo‘yicha baho beradi: 1) Mantiq va izchillik, 2) Taqdim etilgan dalillarning ishonchliligi va o‘z vaqtida qo‘llanilishi, 3) Qonuniy asos, 4) Sud nutqi madaniyati va ritorika."
    },
    {
      q: "Bitta kompyuterda do‘st bilan qanday bahslashsa bo‘ladi?",
      a: "«Do‘stga qarshi» rejimida bir ishtirokchi da’vogar, ikkinchi ishtirokchi esa javobgar rolini egallaydi. Sudya navbatma-navbat har bir tarafga 60 soniyalik vaqt ajratadi va bahs yakunida har ikki tomon natijalarini taqqoslab, g‘olibni e’lon qiladi."
    },
    {
      q: "LexCourt orqali advokatlik litsenziyasi imtihonlariga tayyorlansa bo‘ladimi?",
      a: "Ha! Platformaning asosiy vazifasi — yuridik fakultet talabalari va advokatlik maqomini olishga tayyorlanayotgan stajyorlarda sud zalidagi tezkor raddiya berish, dalillar zanjirini tuzish va hayajonni yengish ko‘nikmasini shakllantirishdir."
    },
    {
      q: "Foydalanuvchi ma’lumotlari va natijalari qayerda saqlanadi?",
      a: "Barcha ro‘yxatdan o‘tgan talabalar ma’lumotlari, to‘plangan tajriba (XP) ballari va ochilgan nishonlar xavfsiz Firebase Firestore bulutli ma’lumotlar bazasida doimiy saqlanadi."
    },
    {
      q: "Platformadan foydalanish mutlaqo bepulmi?",
      a: "Ha, LexCourt barcha huquqshunos talabalar, stajyorlar va yosh mutaxassislar uchun mutlaqo bepul va ochiq platformadir."
    }
  ];

  return (
    <PageShell>
      {/* ========================================================
          1. LIGHT SECTION (FULL SCREEN): MODERN REALISTIC HERO & ORBITING TECH
          ======================================================== */}
      <section className="min-h-screen flex flex-col justify-center bg-[#FAF7EE] light-dot-bg px-4 sm:px-6 lg:px-8 py-20 border-b border-[#E8E2D5] relative overflow-hidden">
        {/* Subtle top ambient warmth */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-80 bg-gradient-to-b from-amber-200/25 to-transparent pointer-events-none" />

        <div className="max-w-6xl mx-auto my-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Column: Heading, Value Proposition, CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Announcement capsule inspired by p1 / modern design */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-amber-600/30 bg-white/90 backdrop-blur-sm text-xs text-[#1E293B] font-medium shadow-sm hover:border-amber-600 transition-colors"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" />
              <span className="font-semibold text-amber-900 uppercase tracking-wide text-[11px]">AI Sud Zaliga Xush Kelibsiz</span>
              <span className="text-slate-300">|</span>
              <span className="text-[#475569]">Yangi fuqarolik ishi qo‘shildi</span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-800" />
            </motion.div>

            {/* Main Headlines */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-3"
            >
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif font-bold text-[#0F172A] tracking-tight leading-[1.06]">
                LexCourt
              </h1>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-semibold text-amber-950/85">
                Nazariyadan sud zaliga.
              </h2>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-[#334155] max-w-xl font-normal leading-relaxed"
            >
              Yuridik fakultet talabalari va advokatlikka tayyorlanuvchilar uchun haqiqiy fuqarolik ishlari asosida AI advokat bilan bahslashish, dalillar zanjirini tuzish va xolis sudya tahlilini olish platformasi.
            </motion.p>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-3.5 pt-2"
            >
              {isAuthenticated ? (
                <Link to="/dashboard" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto bg-[#0F172A] hover:bg-black text-white px-8 py-3.5 rounded-full font-semibold transition shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-sm active:scale-98">
                    <span>Ishlar xaritasiga o‘tish</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
              ) : (
                <>
                  <Link to="/register" className="w-full sm:w-auto">
                    <button className="w-full sm:w-auto bg-[#0F172A] hover:bg-black text-white px-8 py-3.5 rounded-full font-semibold transition shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-sm active:scale-98">
                      <span>Sudga kirish (Tekin sinov)</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>

                  <button
                    onClick={handleDemoLogin}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 border border-[#B88E1C]/60 hover:bg-[#B88E1C]/10 text-[#0F172A] rounded-full px-6 py-3.5 font-medium transition bg-white shadow-sm text-sm"
                  >
                    <Sparkles className="w-4 h-4 text-amber-700" />
                    <span>Demo hisob bilan kirish</span>
                  </button>
                </>
              )}
            </motion.div>

            {/* Metric pill tags */}
            <div className="pt-6 grid grid-cols-3 gap-3 border-t border-[#E8E2D5] max-w-lg text-left">
              <div>
                <span className="block text-xl font-bold font-serif text-[#0F172A]">5+ Keys</span>
                <span className="text-[11px] text-[#64748B]">Real fuqarolik ishlari</span>
              </div>
              <div>
                <span className="block text-xl font-bold font-serif text-amber-800">4 Mezon</span>
                <span className="text-[11px] text-[#64748B]">10 ballik xolis AI</span>
              </div>
              <div>
                <span className="block text-xl font-bold font-serif text-emerald-700">60 Soniya</span>
                <span className="text-[11px] text-[#64748B]">Sud nutqi replikasi</span>
              </div>
            </div>

            {/* University partner tags */}
            <div className="pt-4 flex items-center gap-2 text-[11px] text-[#64748B]">
              <Building2 className="w-4 h-4 text-amber-700 shrink-0" />
              <span className="font-medium text-[#1E293B]">Hamkor fakultetlar:</span>
              <span className="truncate">TDYU · JIDU · O‘zMU · Sudyalar Oliy Maktabi</span>
            </div>
          </div>

          {/* Right Column: Orbiting Circles Component from prompt1 */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            <OrbitingCirclesSpotlightDemo />
          </div>
        </div>
      </section>

      {/* ========================================================
          2. DARK SECTION (FULL SCREEN): TESSERACT.MARKETING STYLE
             "QANDAY O‘YNALADI?" ANIMATED VERTICAL TIMELINE
          ======================================================== */}
      <section id="how-it-works" className="min-h-screen flex flex-col justify-center dark-grid-bg text-white px-4 sm:px-6 lg:px-8 py-24 border-b border-white/10 relative overflow-hidden">
        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-500/10 blur-[120px] pointer-events-none" />

        <div className="max-w-5xl mx-auto my-auto w-full space-y-16 relative z-10">
          {/* Section Header */}
          <div className="text-center space-y-3">
            <span className="text-xs uppercase font-bold tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/25 px-4 py-1.5 rounded-full inline-block">
              Bosqichma-bosqich jarayon
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight">
              Sud simulyatsiyasi qanday o‘ynaladi?
            </h2>
            <p className="text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
              4 ta qadamda nazariy bilimlarni sud zalidagi haqiqiy advokatlik tajribasiga aylantiring.
            </p>
          </div>

          {/* Vertical Timeline Container with Central Orange Line & Alternating Cards */}
          <div className="relative pt-4 pb-4">
            {/* Central Glowing Vertical Line (visible on md+) */}
            <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-amber-500/20 via-amber-500 to-amber-500/20 hidden md:block" />

            <div className="space-y-16 sm:space-y-20">
              {/* Step 01: Left Card, Right Ghost Number 01 */}
              <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
                {/* Center Node Marker on the Line */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-10 w-6 h-6 rounded-full border-2 border-amber-500 bg-[#080C14] items-center justify-center z-20 shadow-glow">
                  <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                </div>

                {/* Left Side: Step Card */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="w-full md:w-[46%] rounded-2xl bg-[#0E1422] border border-white/10 hover:border-amber-500/50 p-6 sm:p-8 space-y-4 text-left shadow-card relative group transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-glow">
                      <FileText className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-white group-hover:text-amber-400 transition-colors">
                      1. Ishni va ashyoviy dalillarni o‘rganing
                    </h3>
                  </div>

                  <div className="border-l-2 border-amber-500 pl-4 py-1 text-xs sm:text-sm text-amber-200/90 font-medium leading-relaxed">
                    Sud zaliga asossiz kirilmaydi. Avval barcha da’vo talablari va dalillar sinchiklab tahlil qilinadi.
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Fuqarolik ishi bo‘yicha taraflar vajlari, qo‘lda yozilgan tilxat asl nusxasi, Telegram yozishmalari, bank to‘lov kvitansiyasi va guvohlar ko‘rsatmasini ko‘rib chiqasiz.
                  </p>
                </motion.div>

                {/* Right Side: Ghost Number 01 */}
                <div className="w-full md:w-[46%] flex items-center justify-start md:pl-10 text-left">
                  <span className="text-7xl sm:text-9xl font-black font-mono ghost-number select-none">
                    01
                  </span>
                </div>
              </div>

              {/* Step 02: Left Ghost Number 02, Right Card */}
              <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
                {/* Center Node Marker on the Line */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-10 w-6 h-6 rounded-full border-2 border-amber-500 bg-[#080C14] items-center justify-center z-20 shadow-glow">
                  <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                </div>

                {/* Left Side: Ghost Number 02 */}
                <div className="w-full md:w-[46%] flex items-center justify-end md:pr-10 text-right order-2 md:order-1">
                  <span className="text-7xl sm:text-9xl font-black font-mono ghost-number select-none">
                    02
                  </span>
                </div>

                {/* Right Side: Step Card */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="w-full md:w-[46%] rounded-2xl bg-[#0E1422] border border-white/10 hover:border-amber-500/50 p-6 sm:p-8 space-y-4 text-left shadow-card relative group transition-all order-1 md:order-2"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-glow">
                      <UserCheck className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-white group-hover:text-amber-400 transition-colors">
                      2. Rolingizni belgilang (Da’vogar / Javobgar)
                    </h3>
                  </div>

                  <div className="border-l-2 border-amber-500 pl-4 py-1 text-xs sm:text-sm text-amber-200/90 font-medium leading-relaxed">
                    Bir xil ish materiallari bilan ikki xil huquqiy pozitsiyani himoya qilish san’ati.
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Da’vogar bo‘lib 25 000 000 so‘m qarzni to‘liq undirishni talab qiling, yoki Javobgar advokati sifatida da’voning asossizligini va tilxatning haqiqiyligini rad etib, himoya qiling.
                  </p>
                </motion.div>
              </div>

              {/* Step 03: Left Card, Right Ghost Number 03 */}
              <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
                {/* Center Node Marker on the Line */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-10 w-6 h-6 rounded-full border-2 border-amber-500 bg-[#080C14] items-center justify-center z-20 shadow-glow">
                  <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                </div>

                {/* Left Side: Step Card */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="w-full md:w-[46%] rounded-2xl bg-[#0E1422] border border-white/10 hover:border-amber-500/50 p-6 sm:p-8 space-y-4 text-left shadow-card relative group transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-glow">
                      <Mic className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-white group-hover:text-amber-400 transition-colors">
                      3. 3D Sud zalida jonli nutq va replikalar bahsi
                    </h3>
                  </div>

                  <div className="border-l-2 border-amber-500 pl-4 py-1 text-xs sm:text-sm text-amber-200/90 font-medium leading-relaxed">
                    Har bir tarafga 60 soniya vaqt. Hayajonni yengish va mantiqiy raddiya berish sinovi.
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    AI raqib sizning eng zaif vajlaringizga zarba beradi. Siz esa O‘zR Fuqarolik kodeksi normalariga tayanib, o‘z vaqtida ashyoviy dalillarni sudyaga taqdim etasiz.
                  </p>
                </motion.div>

                {/* Right Side: Ghost Number 03 */}
                <div className="w-full md:w-[46%] flex items-center justify-start md:pl-10 text-left">
                  <span className="text-7xl sm:text-9xl font-black font-mono ghost-number select-none">
                    03
                  </span>
                </div>
              </div>

              {/* Step 04: Left Ghost Number 04, Right Card */}
              <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
                {/* Center Node Marker on the Line */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-10 w-6 h-6 rounded-full border-2 border-amber-500 bg-[#080C14] items-center justify-center z-20 shadow-glow">
                  <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                </div>

                {/* Left Side: Ghost Number 04 */}
                <div className="w-full md:w-[46%] flex items-center justify-end md:pr-10 text-right order-2 md:order-1">
                  <span className="text-7xl sm:text-9xl font-black font-mono ghost-number select-none">
                    04
                  </span>
                </div>

                {/* Right Side: Step Card */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="w-full md:w-[46%] rounded-2xl bg-[#0E1422] border border-white/10 hover:border-amber-500/50 p-6 sm:p-8 space-y-4 text-left shadow-card relative group transition-all order-1 md:order-2"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-glow">
                      <Scale className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-white group-hover:text-amber-400 transition-colors">
                      4. Xolis AI Sudya hukmi va 10 ballik tahlil
                    </h3>
                  </div>

                  <div className="border-l-2 border-amber-500 pl-4 py-1 text-xs sm:text-sm text-amber-200/90 font-medium leading-relaxed">
                    Insoniy omillarsiz, 100% qonun va dalillar zanjiriga asoslangan yakuniy qaror.
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Sudya yakuniy hal qiluv qarorini o‘qiydi. 4 ta mezon (Mantiq, Dalillar, Qonuniy asos, Ritorika) bo‘yicha nutqingiz baholanib, shaxsiy xatolar va XP tajriba beriladi.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. LIGHT SECTION (FULL SCREEN): MAQSAD VA TAQQOSLASH
             "NAZARIYA VS LEXCOURT REAL AMALIYOTI"
          ======================================================== */}
      <section id="purpose" className="min-h-screen flex flex-col justify-center bg-white text-[#0F172A] px-4 sm:px-6 lg:px-8 py-24 border-b border-[#E8E2D5] relative overflow-hidden">
        <div className="max-w-6xl mx-auto my-auto w-full space-y-14">
          <div className="text-center space-y-3">
            <span className="text-xs uppercase font-bold tracking-widest text-amber-900 bg-amber-50 border border-amber-300 px-4 py-1.5 rounded-full inline-block">
              Muammo va Yechim
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#0F172A] tracking-tight">
              Yuridik ta’limdagi eng og‘riqli bo‘shliqni to‘ldiramiz
            </h2>
            <p className="text-sm sm:text-base text-[#475569] max-w-2xl mx-auto leading-relaxed">
              Universitet auditoriyasidagi quruq nazariya bilan real sud zalidagi hayajon o‘rtasida ulkan jarlik bor.
            </p>
          </div>

          {/* Side-by-Side Realistic Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Left Card: Traditional law schooling problems */}
            <div className="p-8 sm:p-10 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-6 text-left shadow-sm">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
                <div className="w-10 h-10 rounded-xl bg-slate-200 flex items-center justify-center text-slate-700">
                  <Brain className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-[#0F172A]">
                    An’anaviy ta’lim (Auditoriya)
                  </h3>
                  <span className="text-xs text-slate-500">Quruq moddalar va passiv tinglash</span>
                </div>
              </div>

              <ul className="space-y-4 text-xs sm:text-sm text-[#334155]">
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span><strong>Moddalarni yodlash, ammo amalda bog‘lay olmaslik:</strong> Qonunlarni biladi, ammo sud zalida tilxat, bank cheki yoki SMS xabarni qaysi moddaga asoslashni tushunmaydi.</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span><strong>Ilk suddagi kuchli psixologik hayajon:</strong> Haqiqiy sudya va tajribali advokat qarshisiga chiqqanda dovdirab qolish va replika bera olmaslik.</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span><strong>Mustaqil amaliyot yetishmasligi:</strong> Talabalik davrida sud ishlarida shaxsan qatnashish va xatolardan saboq olish imkoniyatining yo‘qligi.</span>
                </li>
              </ul>
            </div>

            {/* Right Card: LexCourt AI Solution */}
            <div className="p-8 sm:p-10 rounded-2xl bg-[#FAF7EE] border-2 border-amber-600/40 space-y-6 text-left shadow-card relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                LexCourt amaliyoti
              </div>

              <div className="flex items-center gap-3 border-b border-[#E8E2D5] pb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-600/20 border border-amber-600/30 flex items-center justify-center text-amber-900">
                  <ShieldCheck className="w-5 h-5 text-amber-800" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-[#0F172A]">
                    LexCourt AI Simulyatori
                  </h3>
                  <span className="text-xs text-amber-900">Real dalillar va jonli bahslar</span>
                </div>
              </div>

              <ul className="space-y-4 text-xs sm:text-sm text-[#1E293B]">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>1-kursdanoq real sud ishlari ustida ishlash:</strong> Qo‘lda yozilgan tilxatlar, bank cheklari va Telegram yozishmalari bilan mustaqil da’vo va himoya tuzish.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>60 soniyada tezkor raddiya berish ko‘nikmasi:</strong> AI raqibning kutilmagan zarbalariga zudlik bilan qonuniy asoslangan javob qaytarish.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Xolis 4 mezonli AI Sudya xulosasi:</strong> Insoniy tarafkashliksiz ritorika, mantiq, qonun va dalillar bo‘yicha aniq baho va shaxsiy tavsiyalar.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Three Highlight Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <div className="p-6 rounded-xl bg-[#FAF7EE] border border-[#E8E2D5] space-y-2 text-left">
              <span className="text-2xl font-serif font-bold text-amber-900 block">94%</span>
              <h4 className="font-serif font-bold text-[#0F172A] text-base">Hayajon to‘sig‘ini yengish</h4>
              <p className="text-xs text-[#475569] leading-relaxed">
                Talabalar sud zaliga ilk bor kirmasdan oldin o‘nlab marta virtual mashq qilib, o‘ziga bo‘lgan ishonchni mustahkamlaydi.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#FAF7EE] border border-[#E8E2D5] space-y-2 text-left">
              <span className="text-2xl font-serif font-bold text-emerald-800 block">4 Mezon</span>
              <h4 className="font-serif font-bold text-[#0F172A] text-base">Xalqaro baholash standarti</h4>
              <p className="text-xs text-[#475569] leading-relaxed">
                Ritorika, mantiq, dalillar zanjiri va qonuniy asos — professional advokatlik uchun zarur bo‘lgan barcha mezonlar.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#FAF7EE] border border-[#E8E2D5] space-y-2 text-left">
              <span className="text-2xl font-serif font-bold text-[#0F172A] block">100% Real</span>
              <h4 className="font-serif font-bold text-[#0F172A] text-base">Haqiqiy fuqarolik ishlari</h4>
              <p className="text-xs text-[#475569] leading-relaxed">
                To‘qima misollar emas, balki O‘zbekiston sudlarida ko‘rib chiqilgan haqiqiy nizolar va ashyoviy dalillar to‘plami.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. DARK SECTION (FULL SCREEN): REALISTIC COURTROOM DIALOGUE PREVIEW
          ======================================================== */}
      <section className="min-h-screen flex flex-col justify-center dark-grid-bg text-white px-4 sm:px-6 lg:px-8 py-24 border-b border-white/10 relative overflow-hidden">
        <div className="max-w-5xl mx-auto my-auto w-full space-y-10">
          <div className="text-center space-y-3">
            <span className="text-xs uppercase font-bold tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/25 px-4 py-1.5 rounded-full inline-block">
              Jonli Sud Zali Simulyatsiyasi
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight">
              Sud zalidagi haqiqiy bahs jarayoni
            </h2>
            <p className="text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
              Talaba o‘z nutqi bilan da’voni himoya qiladi, AI advokat raddiya bildiradi, AI sudya esa yakuniy qaror chiqaradi.
            </p>
          </div>

          {/* Realistic Courtroom Audio / Visual Terminal Card */}
          <div className="rounded-[24px] bg-[#0E1422] border border-amber-500/30 p-6 sm:p-8 shadow-card relative overflow-hidden">
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between border-b border-white/10 pb-4 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-glow">
                  <Scale className="w-5 h-5 animate-pulse" />
                </div>
                <div className="text-left">
                  <h4 className="text-base font-serif font-bold text-white">1-Fuqarolik Sud Zali</h4>
                  <p className="text-[11px] text-slate-400">Ish № 2-104/2026 · Toshkent tumanlararo sudi</p>
                </div>
              </div>

              {/* Status indicators */}
              <div className="flex items-center gap-3 text-xs">
                {/* Audio waves visualizer simulation */}
                <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-amber-950/40 border border-amber-500/30 text-amber-400">
                  <Volume2 className="w-3.5 h-3.5 mr-1" />
                  <span className="w-1 h-3 bg-amber-400 animate-pulse rounded-full" />
                  <span className="w-1 h-4 bg-amber-400 animate-pulse rounded-full delay-75" />
                  <span className="w-1 h-2 bg-amber-400 animate-pulse rounded-full delay-150" />
                  <span className="w-1 h-5 bg-amber-400 animate-pulse rounded-full delay-100" />
                  <span className="w-1 h-3 bg-amber-400 animate-pulse rounded-full" />
                  <span className="ml-1 text-[11px] font-mono">Audio jonli</span>
                </div>

                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 font-medium">
                  <Mic className="w-3.5 h-3.5 animate-pulse" /> Replikalar: 60s
                </span>
              </div>
            </div>

            {/* Live Chat / Dialog Stream */}
            <div className="py-6 space-y-4 min-h-[220px]">
              {trialDialogue.map((d, index) => {
                const isActive = index === currentSpeech;
                return (
                  <motion.div
                    key={index}
                    animate={{ opacity: isActive ? 1 : 0.45, scale: isActive ? 1.01 : 0.99 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setCurrentSpeech(index)}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      isActive
                        ? 'bg-black/60 border-amber-500/60 shadow-md ring-1 ring-amber-500/20'
                        : 'bg-white/5 border-white/5 hover:border-white/15'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-serif font-bold text-sm text-white flex items-center gap-2">
                        {d.role === 'judge' || d.role === 'verdict' ? (
                          <Scale className="w-4 h-4 text-amber-400" />
                        ) : (
                          <Mic className="w-4 h-4 text-slate-300" />
                        )}
                        {d.speaker}
                      </span>
                      <span className={`text-[10px] px-2.5 py-0.5 rounded-full border ${d.color}`}>
                        {d.badge}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {d.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Controls */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
              <span className="text-slate-400 text-left">
                Replikalar avtomatik almashinadi. Istalgan replikani bosib tanlashingiz mumkin.
              </span>
              <Link to="/case/qarz-nizosi">
                <button className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold px-6 py-2.5 rounded-full flex items-center gap-2 transition shadow-glow">
                  <span>Sud zalida o‘ynab ko‘rish</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          5. LIGHT SECTION (FULL SCREEN): GAMIFIKATSIYA VA ISHLAR XARITASI
             EXACTLY AS IN USER'S ATTACHED SCREENSHOT
          ======================================================== */}
      <section id="showcase" className="min-h-screen flex flex-col justify-center bg-[#FAF7EE] text-[#0F172A] px-4 sm:px-6 lg:px-8 py-24 border-b border-[#E8E2D5] relative overflow-hidden">
        <div className="max-w-5xl mx-auto my-auto w-full space-y-10">
          <div className="text-center space-y-3">
            <span className="text-xs uppercase font-bold tracking-widest text-amber-900 bg-amber-50 border border-amber-300 px-4 py-1.5 rounded-full inline-block">
              Sud Amaliyoti Yo‘li (Gamifikatsiya)
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#0F172A] tracking-tight">
              Bosqichma-bosqich keyslar xaritasi
            </h2>
            <p className="text-sm text-[#475569] max-w-xl mx-auto leading-relaxed">
              1-bosqich ochiq: qarz nizosida o‘z dalillaringiz bilan bahslashib g‘alaba qozoning va keyingi murakkab ishlarni oching.
            </p>
          </div>

          {/* Gamified Roadmap matching user's uploaded screenshot */}
          <GamifiedRoadmap />

          {/* Expandable/Inspect Case 1 Parchment Dossier */}
          <div className="parchment-sheet rounded-2xl p-6 sm:p-8 text-[#0F172A] space-y-5 text-left shadow-lg relative border border-amber-600/30 max-w-3xl mx-auto">
            {/* Top Header */}
            <div className="border-b border-slate-300 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-800 shrink-0">
                  <Scale className="w-4 h-4 text-amber-800" />
                </div>
                <div>
                  <span className="font-bold text-base sm:text-lg uppercase tracking-wider text-[#0F172A] block font-mono">
                    FUQAROLIK ISHI № 2-104/2026
                  </span>
                  <span className="text-[11px] text-[#64748B]">
                    Toshkent shahar fuqarolik ishlari bo‘yicha tumanlararo sudi
                  </span>
                </div>
              </div>

              {/* Role Toggle */}
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200 text-xs font-medium self-start sm:self-center">
                <button
                  onClick={() => setActiveCaseTab('plaintiff')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    activeCaseTab === 'plaintiff'
                      ? 'bg-[#0F172A] text-white shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-black'
                  }`}
                >
                  Da’vogar
                </button>
                <button
                  onClick={() => setActiveCaseTab('defendant')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    activeCaseTab === 'defendant'
                      ? 'bg-[#0F172A] text-white shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-black'
                  }`}
                >
                  Javobgar
                </button>
              </div>
            </div>

            {/* Facts quote */}
            <p className="italic text-xs sm:text-sm text-[#334155] bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              «2024-yil 15-mart kuni Bobur Karimov (da’vogar) Sardor Alimovga (javobgar) 25 000 000 so‘m miqdorida qarz bergan va tilxat olgan. Belgilangan muddat o‘tgan bo‘lsa-da, javobgar mablag‘ni qaytarmagan...»
            </p>

            {/* 4 Evidence items */}
            <div className="grid grid-cols-2 gap-2.5 text-[11px] sm:text-xs">
              <div className="p-2.5 rounded-lg bg-white border border-slate-200 shadow-xs flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-900 font-bold flex items-center justify-center shrink-0 text-[10px]">1</span>
                <span className="truncate"><strong>Tilxat asl nusxasi</strong></span>
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-slate-200 shadow-xs flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-900 font-bold flex items-center justify-center shrink-0 text-[10px]">2</span>
                <span className="truncate"><strong>Telegram yozishmalari</strong></span>
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-slate-200 shadow-xs flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-900 font-bold flex items-center justify-center shrink-0 text-[10px]">3</span>
                <span className="truncate"><strong>Guvoh ko‘rsatmasi</strong></span>
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-slate-200 shadow-xs flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-900 font-bold flex items-center justify-center shrink-0 text-[10px]">4</span>
                <span className="truncate"><strong>Bank to‘lov cheki</strong></span>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
              <span className="text-[#64748B]">
                Pozitsiya: <strong>{activeCaseTab === 'plaintiff' ? 'Da’vogar (Qarz undirish)' : 'Javobgar (Da’voni rad etish)'}</strong>
              </span>
              <Link to="/case/qarz-nizosi">
                <button className="bg-[#0F172A] hover:bg-black text-white px-5 py-2 rounded-full font-semibold flex items-center gap-2 transition shadow-sm active:scale-95">
                  <span>Sudga kirish</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          6. DARK SECTION (FULL SCREEN): MARTABA VA NISHONLAR
          ======================================================== */}
      <section className="min-h-screen flex flex-col justify-center dark-grid-bg text-white px-4 sm:px-6 lg:px-8 py-24 border-b border-white/10 relative overflow-hidden">
        <div className="max-w-5xl mx-auto my-auto w-full space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs uppercase font-bold tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/25 px-4 py-1.5 rounded-full inline-block">
              Kasbiy martaba
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight">
              Talabadan Sudyagacha: 6 ta malaka darajasi
            </h2>
            <p className="text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
              Sud jarayonlaridagi g‘alabalar va yuqori ballar orqali yuridik martabangizni oshirib boring.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-center">
            {[
              { lvl: 1, title: 'Talaba', xp: '0 XP' },
              { lvl: 2, title: 'Stajyor', xp: '200 XP' },
              { lvl: 3, title: 'Yosh advokat', xp: '500 XP' },
              { lvl: 4, title: 'Advokat', xp: '1000 XP' },
              { lvl: 5, title: 'Katta advokat', xp: '2000 XP' },
              { lvl: 6, title: 'Sudya', xp: '3500 XP' },
            ].map((item) => (
              <div key={item.lvl} className="p-4 rounded-xl bg-[#0E1422] border border-white/10 hover:border-amber-500/40 space-y-1 shadow-card transition-all">
                <span className="text-[11px] text-amber-400 font-bold block">{item.lvl}-daraja</span>
                <h4 className="font-serif font-bold text-base text-white">{item.title}</h4>
                <span className="text-[10px] text-slate-400 block">{item.xp}</span>
              </div>
            ))}
          </div>

          <div className="p-6 rounded-[20px] bg-[#0E1422] border border-amber-500/30 flex flex-wrap items-center justify-between gap-4 text-xs shadow-card">
            <div className="flex items-center gap-3">
              <Trophy className="w-7 h-7 text-amber-400 shrink-0" />
              <div className="text-left">
                <span className="font-bold text-white block text-sm">Kasbiy faxriy nishonlar:</span>
                <span className="text-slate-300">«Birinchi ish», «Birinchi g‘alaba», «Notiq», «Dalil ustasi», «Mukammal himoya»</span>
              </div>
            </div>
            <Link to="/leaderboard" className="text-amber-400 hover:text-amber-300 font-semibold underline underline-offset-4 flex items-center gap-1">
              <span>Yetakchilar reytingini ko‘rish</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
          7. DARK SECTION (FULL SCREEN): FAQ VA YAKUNIY CHAQIRUV
          ======================================================== */}
      <section id="faq" className="min-h-screen flex flex-col justify-center dark-grid-bg text-white px-4 sm:px-6 lg:px-8 py-24 relative overflow-hidden">
        <div className="max-w-4xl mx-auto my-auto w-full space-y-16">
          {/* FAQ Accordion */}
          <div>
            <div className="text-center space-y-3 mb-10">
              <span className="text-xs uppercase font-bold tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/25 px-4 py-1.5 rounded-full inline-block">
                FAQ
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
                Tez-tez beriladigan savollar
              </h2>
              <p className="text-xs text-slate-400">
                Platforma ishlash mexanizmi haqida eng ko‘p uchraydigan savollarga aniq javoblar.
              </p>
            </div>

            <div className="space-y-3 text-left">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={index}
                    className="rounded-[16px] bg-[#0E1422] border border-white/10 overflow-hidden transition-all"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full p-5 flex items-center justify-between text-left text-sm font-semibold text-white hover:text-amber-400 transition-colors"
                    >
                      <span className="flex items-center gap-3">
                        <HelpCircle className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>{faq.q}</span>
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-xs text-slate-300 leading-relaxed border-t border-white/5">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Final Call to Action */}
          <div className="p-10 sm:p-14 rounded-[24px] bg-gradient-to-b from-[#0E1422] to-[#070A11] border border-amber-500/40 text-center relative overflow-hidden shadow-2xl">
            <div className="relative z-10 max-w-xl mx-auto space-y-5">
              <div className="w-12 h-12 mx-auto rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-glow">
                <Gavel className="w-6 h-6" />
              </div>

              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
                Birinchi sud ishingizni bugun boshlang
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Hech qanday to‘lovlarsiz ro‘yxatdan o‘ting, o‘z rolingizni tanlang va 3D AI sud zalida o‘z dalillaringiz bilan bahslashib ko‘ring.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link to="/register" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-[#080C14] px-8 py-3.5 rounded-full font-bold text-sm shadow-glow flex items-center justify-center gap-2 transition active:scale-95">
                    <span>Hisob yaratish (Tekin)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>

                <button
                  onClick={handleDemoLogin}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full border border-white/20 hover:border-amber-400/60 bg-white/5 text-white text-sm font-medium transition"
                >
                  Demo hisob bilan kirish
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
};
