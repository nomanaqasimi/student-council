import React from 'react';
import { Loader2 } from 'lucide-react';

export const PrimaryButton = ({
  children,
  type = 'submit',
  isLoading = false,
  disabled = false,
  onClick,
  className = '',
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#eb6c44] hover:bg-[#e15e35] active:bg-[#cb4d26] text-white py-3 px-6 text-xs sm:text-[13px] font-bold uppercase tracking-wider shadow-sm hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#eb6c44]/25 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Please wait...</span>
        </>
      ) : (
        children
      )}
    </button>
  );
};
