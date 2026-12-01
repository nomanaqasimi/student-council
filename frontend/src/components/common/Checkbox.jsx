import React from 'react';
import { Check } from 'lucide-react';

export const Checkbox = ({
  id,
  name,
  checked,
  onChange,
  label,
  disabled = false,
  className = '',
}) => {
  return (
    <label
      htmlFor={id || name}
      className={`inline-flex items-start gap-2 cursor-pointer select-none text-xs text-slate-600 ${
        disabled ? 'cursor-not-allowed opacity-50' : 'hover:text-slate-900'
      } ${className}`}
    >
      <div className="relative flex items-center mt-0.5">
        <input
          id={id || name}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="peer sr-only"
        />
        <div className="w-4 h-4 rounded border border-slate-300 bg-white transition-all duration-150 peer-checked:bg-[#1f6e58] peer-checked:border-[#1f6e58] peer-focus-visible:ring-2 peer-focus-visible:ring-[#1f6e58]/30 flex items-center justify-center">
          <Check className="w-3 h-3 text-white stroke-[3] opacity-0 peer-checked:opacity-100 transition-opacity" />
        </div>
      </div>
      {label && <span className="leading-snug">{label}</span>}
    </label>
  );
};
