import React from 'react';

export interface ProgressBarProps {
  value: number; // 0 to 100
  max?: number;
  label?: string;
  subLabel?: string;
  color?: 'brass' | 'sage' | 'oxblood';
  showPercent?: boolean;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  label,
  subLabel,
  color = 'brass',
  showPercent = true,
  className = ''
}) => {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  const gradients = {
    brass: 'from-brass-dark via-brass to-brass-2',
    sage: 'from-sage-dark via-sage to-sage-light',
    oxblood: 'from-oxblood-dark via-oxblood to-oxblood-light',
  };

  return (
    <div className={`w-full space-y-1.5 ${className}`}>
      {(label || showPercent) && (
        <div className="flex justify-between items-center text-xs">
          {label && <span className="font-medium text-parchment/80">{label}</span>}
          {subLabel && <span className="text-muted">{subLabel}</span>}
          {showPercent && (
            <span className="font-semibold text-brass tabular-nums">
              {percentage}%
            </span>
          )}
        </div>
      )}
      <div className="h-2.5 w-full bg-ink rounded-full overflow-hidden border border-brass/15 p-[1px]">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${gradients[color]} transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
