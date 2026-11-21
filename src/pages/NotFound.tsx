import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, ArrowLeft } from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { Button } from '../components/ui/Button';

export const NotFound: React.FC = () => {
  return (
    <PageShell>
      <div className="max-w-md mx-auto py-32 px-4 text-center space-y-6">
        <div className="w-16 h-16 mx-auto rounded-full bg-brass/10 border border-brass/40 flex items-center justify-center text-brass">
          <Scale className="w-8 h-8" />
        </div>
        <h1 className="text-4xl font-serif font-bold text-parchment">
          404 — Sahifa topilmadi
        </h1>
        <p className="text-xs text-muted leading-relaxed">
          Siz qidirayotgan sud hujjati yoki sahifa mavjud emas yoki o‘chirilgan.
        </p>
        <div className="pt-2">
          <Link to="/">
            <Button variant="primary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Bosh sahifaga qaytish
            </Button>
          </Link>
        </div>
      </div>
    </PageShell>
  );
};
