import React, { useState } from 'react';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

export const PasswordField = ({
  id,
  name,
  label,
  value,
  onChange,
  placeholder = 'Password',
  error,
  required = false,
  disabled = false,
  autoComplete = 'current-password',
  className = '',
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label
          htmlFor={id || name}
          className="block text-xs font-medium text-slate-600 mb-1"
        >
          {label}
          {required && <span className="ml-0.5 text-[#eb6c44]">*</span>}
        </label>
      )}

      <div className="relative">
        <input
          id={id || name}
          name={name}
          type={showPassword ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          disabled={disabled}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={`block w-full rounded-lg border bg-white py-2.5 pl-3.5 pr-10 text-sm text-slate-800 placeholder:text-slate-400 transition-all duration-150 focus:outline-none focus:ring-2 disabled:bg-slate-50 disabled:cursor-not-allowed ${
            error
              ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15'
              : 'border-slate-300/90 hover:border-slate-400 focus:border-[#2d6a56] focus:ring-[#2d6a56]/15'
          }`}
        />

        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          tabIndex={-1}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
          className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#1f6e58] hover:text-[#174638] focus:outline-none transition-colors"
        >
          {showPassword ? (
            <EyeOff className="w-4 h-4 stroke-[2.2]" />
          ) : (
            <Eye className="w-4 h-4 stroke-[2.2]" />
          )}
        </button>
      </div>

      {error && (
        <p className="mt-1 flex items-center gap-1 text-[11px] text-red-600 font-medium">
          <AlertCircle className="w-3 h-3 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};
