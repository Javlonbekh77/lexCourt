import React, { forwardRef } from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightElement?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, leftIcon, rightElement, className = '', id, ...props }, ref) => {
    const inputId = id || props.name;

    return (
      <div className="w-full space-y-1.5 text-left">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-parchment/90">
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted">
              {leftIcon}
            </div>
          )}
          <input
            id={inputId}
            ref={ref}
            className={`w-full h-12 rounded-[10px] bg-ink-2 text-parchment placeholder-muted/60 text-sm border transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-brass focus:border-brass ${
              leftIcon ? 'pl-10' : 'pl-4'
            } ${rightElement ? 'pr-11' : 'pr-4'} ${
              error
                ? 'border-oxblood focus:ring-oxblood focus:border-oxblood'
                : 'border-brass/25 hover:border-brass/40'
            } ${className}`}
            {...props}
          />
          {rightElement && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              {rightElement}
            </div>
          )}
        </div>
        {error && (
          <p className="text-xs text-oxblood-light font-medium tracking-wide flex items-center gap-1">
            <span>•</span> {error}
          </p>
        )}
        {hint && !error && (
          <p className="text-xs text-muted">
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
