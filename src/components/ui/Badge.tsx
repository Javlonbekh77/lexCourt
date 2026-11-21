import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'brass' | 'sage' | 'oxblood' | 'muted' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'brass',
  size = 'md',
  className = '',
  icon
}) => {
  const variants = {
    brass: 'bg-brass/15 text-brass-2 border border-brass/35',
    sage: 'bg-sage/15 text-[#65C28F] border border-sage/40',
    oxblood: 'bg-oxblood/20 text-[#FFA0AC] border border-oxblood/40',
    muted: 'bg-white/5 text-muted border border-white/10',
    outline: 'border border-brass/30 text-parchment/80',
  };

  const sizes = {
    sm: 'text-xs px-2 py-0.5 rounded-md gap-1',
    md: 'text-xs px-2.5 py-1 rounded-full gap-1.5 font-medium',
  };

  return (
    <span className={`inline-flex items-center tracking-wide uppercase select-none ${variants[variant]} ${sizes[size]} ${className}`}>
      {icon}
      <span>{children}</span>
    </span>
  );
};
