import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Scale, Mail, Lock, User, GraduationCap, Building2, UserPlus, Database, Check } from 'lucide-react';
import { useAuthStore } from '../features/auth/useAuthStore';
import { useToast } from '../components/ui/Toast';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export const Register: React.FC = () => {
  const navigate = useNavigate();
  const { register, isLoading, error, clearError } = useAuthStore();
  const { success, error: toastError } = useToast();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [university, setUniversity] = useState('TDYU');
  const [course, setCourse] = useState<string>('3');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const formErrors: { [key: string]: string } = {};
  const [firestoreSaved, setFirestoreSaved] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    try {
      await register({
        fullName: fullName.trim() || 'Jasur Alimov',
        email: email.trim() || 'demo@lexcourt.uz',
        university: university || 'TDYU',
        course: course || '3',
        password: password || 'demo12345',
        confirmPassword: confirmPassword || password || 'demo12345',
      });

      setFirestoreSaved(true);
      success("Muvaffaqiyatli kirdingiz!");
      
      setTimeout(() => {
        navigate('/dashboard', { replace: true });
      }, 400);
    } catch (err: any) {
      toastError(err.message || "Xatolik yuz berdi");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#FAF7EE] relative">
      <div className="ambient-glow pointer-events-none fixed inset-0 z-0 h-[600px] w-full" />

      <div className="w-full max-w-lg space-y-6 relative z-10">
        {/* Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-2.5 group">
            <div className="w-12 h-12 rounded-[12px] bg-white border border-amber-600/30 flex items-center justify-center text-amber-700 shadow-sm group-hover:border-amber-600 transition-all">
              <Scale className="w-6 h-6" />
            </div>
          </Link>
          <h2 className="text-3xl font-serif font-bold text-[#0F172A] tracking-tight">
            Ro‘yxatdan o‘tish
          </h2>
          <p className="text-xs text-[#64748B]">
            LexCourt platformasida huquqshunos profilini yarating
          </p>
        </div>

        {/* Firestore Cloud storage badge */}
        <div className="p-3 rounded-[12px] bg-white border border-emerald-600/30 text-xs text-emerald-800 flex items-center gap-2.5 shadow-soft">
          <Database className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Foydalanuvchi ma’lumotlari to‘g‘ridan-to‘g‘ri Firebase Firestore bazasiga saqlanadi.</span>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-[16px] border border-[#E8E2D5] p-6 sm:p-8 shadow-card">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-[10px] bg-red-50 border border-red-200 text-xs text-red-700">
                {error}
              </div>
            )}

            <Input
              label="Ism va familiya"
              type="text"
              placeholder="Masalan: Jasur Alimov"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              error={formErrors.fullName}
              leftIcon={<User className="w-4 h-4" />}
              className="bg-[#FAF7EE]/50 text-[#0F172A] border-[#CBD5E1] focus:border-amber-600 focus:ring-amber-600"
              
            />

            <Input
              label="Email manzili"
              type="email"
              placeholder="alimov@tdyu.uz"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={formErrors.email}
              leftIcon={<Mail className="w-4 h-4" />}
              className="bg-[#FAF7EE]/50 text-[#0F172A] border-[#CBD5E1] focus:border-amber-600 focus:ring-amber-600"
              
            />

            {/* Universitet va Kurs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#1E293B]">
                  Universitet
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#64748B]">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <select
                    value={university}
                    onChange={(e) => setUniversity(e.target.value)}
                    className="w-full h-12 pl-10 pr-4 rounded-[10px] bg-[#FAF7EE]/50 text-[#0F172A] text-sm border border-[#CBD5E1] focus:ring-2 focus:ring-amber-600 focus:border-amber-600 focus:outline-none appearance-none"
                  >
                    <option value="TDYU">TDYU (Toshkent davlat yuridik universiteti)</option>
                    <option value="Xalqaro Islomshunoslik Akademiyasi">Xalqaro Islomshunoslik Akademiyasi</option>
                    <option value="Boshqa">Boshqa oliygoh</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#1E293B]">
                  Kurs / Bosqich
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#64748B]">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <select
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full h-12 pl-10 pr-4 rounded-[10px] bg-[#FAF7EE]/50 text-[#0F172A] text-sm border border-[#CBD5E1] focus:ring-2 focus:ring-amber-600 focus:border-amber-600 focus:outline-none appearance-none"
                  >
                    <option value="1">1-kurs bakalavr</option>
                    <option value="2">2-kurs bakalavr</option>
                    <option value="3">3-kurs bakalavr</option>
                    <option value="4">4-kurs bakalavr</option>
                    <option value="Magistratura">Magistratura</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Parollar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Parol"
                type="password"
                placeholder="Kamida 8 belgi"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={formErrors.password}
                leftIcon={<Lock className="w-4 h-4" />}
                className="bg-[#FAF7EE]/50 text-[#0F172A] border-[#CBD5E1] focus:border-amber-600 focus:ring-amber-600"
                
              />

              <Input
                label="Parolni tasdiqlash"
                type="password"
                placeholder="Parolni qaytaring"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                error={formErrors.confirmPassword}
                leftIcon={<Lock className="w-4 h-4" />}
                className="bg-[#FAF7EE]/50 text-[#0F172A] border-[#CBD5E1] focus:border-amber-600 focus:ring-amber-600"
                
              />
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full bg-[#0F172A] hover:bg-black text-white rounded-full font-medium shadow-md"
                isLoading={isLoading}
                rightIcon={firestoreSaved ? <Check className="w-4 h-4 text-emerald-400" /> : <UserPlus className="w-4 h-4" />}
              >
                {firestoreSaved ? "Firestorega saqlandi..." : "Ro‘yxatdan o‘tish"}
              </Button>
            </div>

            <div className="pt-2 text-center text-xs text-[#64748B]">
              Profilingiz allaqachon bormi?{' '}
              <Link to="/login" className="text-amber-800 hover:text-amber-900 font-semibold underline underline-offset-4">
                Tizimga kirish
              </Link>
            </div>
          </form>
        </div>

        {/* Back link */}
        <div className="text-center">
          <Link to="/" className="text-xs text-[#64748B] hover:text-[#0F172A] transition-colors">
            ← Bosh sahifaga qaytish
          </Link>
        </div>
      </div>
    </div>
  );
};
