import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';

export const NotFound = () => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 bg-background text-foreground text-center">
      <div className="mb-8">
        <BrandLogo size="lg" />
      </div>

      <div className="w-full max-w-md bg-card p-8 rounded-2xl border border-border shadow-xl shadow-stone-900/10">
        <h1 className="text-4xl font-extrabold text-foreground tracking-tight mb-2">404</h1>
        <h2 className="text-lg font-semibold text-foreground mb-2">Page Not Found</h2>
        <p className="text-xs sm:text-sm text-muted mb-6">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>

        <Link
          to="/login"
          className="inline-flex items-center justify-center gap-2 w-full py-3 px-6 rounded-full bg-[#eb6c44] hover:bg-[#e15e35] text-white font-bold uppercase tracking-wider text-xs transition-colors shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Login</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
