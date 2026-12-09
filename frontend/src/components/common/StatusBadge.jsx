import React from 'react';

const STATUS_STYLES = {
  Pending: 'bg-amber-50 text-amber-800 border-amber-200',
  Approved: 'bg-[#f1f7f5] text-[#1f6e58] border-[#bfdacf]',
  Completed: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
  Active: 'bg-[#f1f7f5] text-[#1f6e58] border-[#bfdacf]',
  Disabled: 'bg-rose-50 text-rose-700 border-rose-200',
  Inactive: 'bg-slate-100 text-slate-600 border-slate-200',
  Verified: 'bg-[#f1f7f5] text-[#1f6e58] border-[#bfdacf]',
  Unverified: 'bg-amber-50 text-amber-800 border-amber-200',
};

export const StatusBadge = ({ status }) => {
  const classes =
    STATUS_STYLES[status] || 'bg-slate-100 text-slate-700 border-slate-200';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${classes}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
      {status}
    </span>
  );
};
