import React from 'react';

export const StatCard = ({ label, value, hint, icon: Icon, tone = 'sage' }) => {
  const toneClasses = {
    sage: 'bg-[#f1f7f5] dark:bg-sage-800/40 text-[#1f6e58] dark:text-sage-200',
    coral: 'bg-[#fdf1ec] dark:bg-coral-500/20 text-[#eb6c44] dark:text-orange-300',
    amber: 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300',
    slate: 'bg-background text-muted',
  }[tone] || 'bg-[#f1f7f5] dark:bg-sage-800/40 text-[#1f6e58] dark:text-sage-200';

  return (
    <div className="bg-card rounded-2xl border border-border p-5 shadow-xs flex items-start justify-between gap-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">
          {label}
        </p>
        <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
          {value}
        </p>
        {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
      </div>
      {Icon && (
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${toneClasses}`}
        >
          <Icon className="w-5 h-5" />
        </div>
      )}
    </div>
  );
};
