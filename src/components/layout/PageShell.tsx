import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface PageShellProps {
  children: React.ReactNode;
  showSpotlight?: boolean;
}

export const PageShell: React.FC<PageShellProps> = ({
  children,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7EE] text-[#0F172A] relative overflow-hidden">
      {/* Floating Capsule Navbar */}
      <Navbar />

      {/* Main Content with alternating sections */}
      <main className="flex-1 relative z-10 flex flex-col">
        {children}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};
