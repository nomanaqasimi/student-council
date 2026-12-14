import React from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export const Footer = () => {
  return (
    <footer className="bg-background border-t border-border text-muted transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-border">
          <div className="md:col-span-2 space-y-3">
            <BrandLogo size="sm" to="/" />
            <p className="text-xs sm:text-sm text-muted max-w-md leading-relaxed">
              A safe, confidential student counselling &amp; guidance ecosystem helping college
              learners navigate academic stress, career choices, and emotional well-being.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#f1f7f5] dark:bg-sage-800/40 border border-[#bfdacf] dark:border-border text-[#174638] dark:text-sage-200 text-xs font-medium">
              <ShieldCheck className="w-4 h-4 text-[#1f6e58] dark:text-sage-400" />
              <span>Strictly Confidential &amp; Privacy-First Portal</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-3">
              Platform
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link to="/counsellors" className="hover:text-[#1f6e58] dark:hover:text-sage-400 transition-colors">
                  Browse Counsellors
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#1f6e58] dark:hover:text-sage-400 transition-colors">
                  Student &amp; Counsellor Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-[#1f6e58] dark:hover:text-sage-400 transition-colors">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-3">
              24/7 Helpline Support
            </h4>
            <div className="p-3.5 rounded-xl bg-card border border-border space-y-1.5">
              <div className="flex items-center gap-2 text-[#1f6e58] dark:text-sage-400 font-semibold text-xs">
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Campus Crisis Care</span>
              </div>
              <p className="text-sm font-bold text-foreground">1-800-CAMPUS-CARE</p>
              <p className="text-[11px] text-muted">
                Available 24/7 for urgent emotional support &amp; guidance.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <p>&copy; {new Date().getFullYear()} CampusWell Student Counselling &amp; Guidance Portal.</p>
          <p>Built for Role-Based Authentication, Appointment Management &amp; Data Privacy.</p>
        </div>
      </div>
    </footer>
  );
};
