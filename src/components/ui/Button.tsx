import React from 'react';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-[10px] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-ink disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.98]';

  const variants = {
    primary: 'bg-brass text-ink hover:bg-brass-2 active:bg-brass shadow-brass hover:shadow-brass-lg focus:ring-brass font-semibold',
    secondary: 'bg-ink-2 text-parchment hover:bg-[#20293D] border border-brass/25 hover:border-brass/50 focus:ring-brass',
    outline: 'border border-brass/40 text-parchment hover:bg-brass/10 hover:border-brass focus:ring-brass',
    danger: 'bg-oxblood text-parchment hover:bg-oxblood-light focus:ring-oxblood shadow-sm',
    ghost: 'text-muted hover:text-parchment hover:bg-white/5 focus:ring-brass/40',
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 h-8 gap-1.5',
    md: 'text-sm px-5 py-2.5 h-11 gap-2',
    lg: 'text-base px-6 py-3 h-12 gap-2.5 font-semibold',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin text-current" />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!isLoading && rightIcon}
    </button>
  );
};
