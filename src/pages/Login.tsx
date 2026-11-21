import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Scale, Mail, Lock, KeyRound, Sparkles, AlertCircle } from 'lucide-react';
import { useAuthStore } from '../features/auth/useAuthStore';
import { useToast } from '../components/ui/Toast';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isLoading, error, clearError } = useAuthStore();
  const { success } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);

  const fromLocation = (location.state as any)?.from || '/dashboard';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setFormError(null);

    try {
      await login({
        email: email.trim() || 'demo@lexcourt.uz',
        password: password || 'demo12345',
        rememberMe
      });
      success('Xush kelibsiz! Tizimga muvaffaqiyatli kirdingiz.');
      navigate(fromLocation, { replace: true });
    } catch (err: any) {
      setFormError(err.message || 'Xatolik yuz berdi');
    }
  };

  const fillDemoCredentials = () => {
    setEmail('demo@lexcourt.uz');
    setPassword('demo12345');
    setFormError(null);
    clearError();
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#FAF7EE] relative">
      <div className="ambient-glow pointer-events-none fixed inset-0 z-0 h-[600px] w-full" />

      <div className="w-full max-w-md space-y-6 relative z-10">
        {/* Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-2.5 group">
            <div className="w-12 h-12 rounded-[12px] bg-white border border-amber-600/30 flex items-center justify-center text-amber-700 shadow-sm group-hover:border-amber-600 transition-all">
              <Scale className="w-6 h-6" />
            </div>
          </Link>
          <h2 className="text-3xl font-serif font-bold text-[#0F172A] tracking-tight">
            LexCourt tizimiga kirish
          </h2>
          <p className="text-xs text-[#64748B]">
            Shaxsiy hisobingizga kiring va sud amaliyotini davom ettiring
          </p>
        </div>

        {/* Demo Account Box */}
        <div className="p-3.5 rounded-[12px] bg-white border border-amber-600/30 text-xs text-[#1E293B] flex items-center justify-between gap-3 shadow-soft">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-700 shrink-0" />
            <div>
              <span className="font-semibold text-amber-900 block">Sinov uchun demo hisob:</span>
              <span className="text-[#64748B]">demo@lexcourt.uz / demo12345</span>
            </div>
          </div>
          <button
            type="button"
            onClick={fillDemoCredentials}
            className="text-xs py-1.5 px-3 rounded-full border border-amber-600/40 text-amber-900 hover:bg-amber-50 font-medium transition shrink-0"
          >
            Avtomatik to‘ldirish
          </button>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-[16px] border border-[#E8E2D5] p-6 sm:p-8 shadow-card">
          <form onSubmit={handleSubmit} className="space-y-4">
            {(formError || error) && (
              <div className="p-3 rounded-[10px] bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{formError || error}</span>
              </div>
            )}

            <Input
              label="Email manzili"
              type="email"
              id="login-email"
              placeholder="talaba@tdyu.uz (yoki demo@lexcourt.uz)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leftIcon={<Mail className="w-4 h-4" />}
              autoComplete="email"
              className="bg-[#FAF7EE]/50 text-[#0F172A] border-[#CBD5E1] focus:border-amber-600 focus:ring-amber-600"
            />

            <Input
              label="Parol"
              type="password"
              id="login-password"
              placeholder="Ixtiyoriy parol (demo12345)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              leftIcon={<Lock className="w-4 h-4" />}
              autoComplete="current-password"
              className="bg-[#FAF7EE]/50 text-[#0F172A] border-[#CBD5E1] focus:border-amber-600 focus:ring-amber-600"
            />

            <div className="flex items-center justify-between text-xs text-[#64748B] pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-amber-700 focus:ring-amber-600"
                />
                <span>Meni eslab qol</span>
              </label>

              <span className="text-slate-400 cursor-not-allowed">
                Parolni unutdingizmi?
              </span>
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full bg-[#0F172A] hover:bg-black text-white rounded-full font-medium shadow-md"
                isLoading={isLoading}
                rightIcon={<KeyRound className="w-4 h-4" />}
              >
                Tizimga kirish
              </Button>
            </div>

            <div className="pt-3 text-center text-xs text-[#64748B]">
              Profilingiz yo‘qmi?{' '}
              <Link to="/register" className="text-amber-800 hover:text-amber-900 font-semibold underline underline-offset-4">
                Ro‘yxatdan o‘tish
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
