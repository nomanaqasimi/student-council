import React from 'react';

const STATUS_STYLES = {
  Pending: 'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-500/30',
  Approved: 'bg-[#f1f7f5] dark:bg-sage-800/40 text-[#1f6e58] dark:text-sage-200 border-[#bfdacf] dark:border-border',
  Completed: 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30',
  Cancelled: 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30',
  Active: 'bg-[#f1f7f5] dark:bg-sage-800/40 text-[#1f6e58] dark:text-sage-200 border-[#bfdacf] dark:border-border',
  Disabled: 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30',
  Inactive: 'bg-background text-muted border-border',
  Verified: 'bg-[#f1f7f5] dark:bg-sage-800/40 text-[#1f6e58] dark:text-sage-200 border-[#bfdacf] dark:border-border',
  Unverified: 'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-500/30',
};

export const StatusBadge = ({ status }) => {
  const classes =
    STATUS_STYLES[status] || 'bg-background text-muted border-border';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${classes}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
      {status}
    </span>
  );
};
