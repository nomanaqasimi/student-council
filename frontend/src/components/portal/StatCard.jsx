import React from 'react';

export const StatCard = ({ label, value, hint, icon: Icon, tone = 'sage' }) => {
  const toneClasses = {
    sage: 'bg-[#f1f7f5] text-[#1f6e58]',
    coral: 'bg-[#fdf1ec] text-[#eb6c44]',
    amber: 'bg-amber-50 text-amber-700',
    slate: 'bg-slate-100 text-slate-700',
  }[tone] || 'bg-[#f1f7f5] text-[#1f6e58]';

  return (
    <div className="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-xs flex items-start justify-between gap-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </p>
        <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#2f2f2f] tracking-tight">
          {value}
        </p>
        {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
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
