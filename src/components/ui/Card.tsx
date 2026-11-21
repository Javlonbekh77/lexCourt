import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'dark' | 'parchment' | 'gold-border';
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'dark',
  hoverEffect = false,
  className = '',
  ...props
}) => {
  const base = 'rounded-[14px] p-6 transition-all duration-200';
  
  const variants = {
    dark: 'bg-ink-2 border border-brass/20 text-parchment shadow-md',
    parchment: 'parchment-sheet text-[#161E2E] border border-[#d8cdb8] shadow-parchment',
    'gold-border': 'bg-ink-2 border-2 border-brass/60 text-parchment shadow-brass',
  };

  const hover = hoverEffect
    ? 'hover:-translate-y-1 hover:border-brass/50 hover:shadow-brass cursor-pointer'
    : '';

  return (
    <div className={`${base} ${variants[variant]} ${hover} ${className}`} {...props}>
      {children}
    </div>
  );
};
