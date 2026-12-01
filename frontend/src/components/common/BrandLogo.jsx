import React from 'react';
import { Link } from 'react-router-dom';

export const BrandLogo = ({ size = 'md', to = '/', className = '' }) => {
  const sizes = {
    sm: {
      wordmark: 'text-xl',
      tagline: 'text-[8px]',
    },
    md: {
      wordmark: 'text-2xl sm:text-[26px]',
      tagline: 'text-[9px]',
    },
    lg: {
      wordmark: 'text-3xl',
      tagline: 'text-[10px]',
    },
  }[size] || {
    wordmark: 'text-2xl sm:text-[26px]',
    tagline: 'text-[9px]',
  };

  return (
    <Link
      to={to}
      className={`inline-flex flex-col items-start select-none focus:outline-none group ${className}`}
    >
      <span
        className={`${sizes.wordmark} font-extrabold tracking-tight leading-none text-[#eb6c44] transition-opacity group-hover:opacity-90`}
      >
        campuswell
      </span>
      <span
        className={`${sizes.tagline} font-semibold uppercase tracking-[0.14em] text-slate-600 mt-1`}
      >
        Your Student Guidance Partner
      </span>
    </Link>
  );
};
