import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import counsellingLogInImg from '../assets/login-register.png';

export const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <div className="relative w-full min-h-screen lg:h-screen lg:overflow-hidden bg-background text-foreground flex flex-col lg:flex-row">
      {/* Full-bleed background scene on desktop */}
      <div className="hidden lg:block absolute inset-0 z-0 pointer-events-none select-none">
        <img
          src={counsellingLogInImg}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-[30%_bottom]"
        />
        {/* Subtle soft warm wash on upper-left to guarantee crisp text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#ffffff]/85 via-[#f4e6dd]/20 to-transparent" />

        {/* Delicate white organic swoosh line & pendant rays matching reference */}
        <svg
          className="absolute inset-0 w-full h-full opacity-80"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="none"
        >
          {/* Pendant lamp gentle rays */}
          <line x1="482" y1="224" x2="472" y2="250" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
          <line x1="510" y1="230" x2="508" y2="258" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
          <line x1="540" y1="230" x2="544" y2="258" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
          <line x1="568" y1="222" x2="578" y2="248" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />

          {/* Sweeping gentle doodle wave */}
          <path
            d="M -20 820 C 120 790, 260 440, 390 480 C 480 508, 430 620, 515 620 C 595 620, 620 430, 740 530 C 860 630, 1280 570, 1460 520"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      </div>

      {/* LEFT / HERO REGION */}
      <section className="relative z-10 w-full lg:flex-1 flex flex-col justify-between px-6 sm:px-12 lg:pl-16 xl:pl-24 lg:pr-10 pt-8 pb-6 lg:pt-14 lg:pb-12">
        <div className="max-w-lg">
          <BrandLogo size="md" />

          <div className="mt-8 sm:mt-10 lg:mt-12 space-y-3">
            <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold text-foreground lg:text-[#2f2f2f] tracking-tight leading-tight">
              Welcome to CampusWell!
            </h1>
            <p className="text-sm sm:text-[15px] text-muted lg:text-[#4c4c4c] leading-relaxed max-w-md font-medium">
              You don&apos;t have to take the first step towards your mental well-being alone.
              Create an account and start your student guidance journey with us, today.
            </p>
          </div>
        </div>

        {/* Mobile/Tablet compact room preview strip */}
        <div className="mt-6 lg:hidden rounded-2xl overflow-hidden h-36 sm:h-48 border border-border shadow-xs">
          <img
            src={counsellingLogInImg}
            alt="Calm student counselling room"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </section>

      {/* RIGHT / FORM PANEL (Full 100vh on desktop with clean subtle right margin) */}
      <aside className="relative z-20 w-full lg:w-[450px] xl:w-[490px] lg:h-screen bg-card text-foreground border-l border-border lg:mr-10 xl:mr-16 shadow-2xl shadow-stone-900/10 flex flex-col lg:overflow-y-auto panel-scroll">
        <div className="w-full max-w-[390px] mx-auto my-auto px-6 sm:px-8 py-8 lg:py-6">
          {/* Form Header */}
          <div className="mb-5">
            <h2 className="text-xl sm:text-[22px] font-bold text-foreground tracking-tight">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 text-xs sm:text-[13px] text-muted leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          {/* Auth Form Content */}
          {children}
        </div>
      </aside>

      {/* Subtle bottom-right support tab matching reference UI */}
      <button
        type="button"
        onClick={() =>
          alert('24/7 Campus Student Support Helpline: 1-800-CAMPUS-CARE')
        }
        className="hidden sm:inline-flex fixed bottom-0 right-4 lg:right-6 z-30 items-center gap-2 bg-[#1f4d3a] hover:bg-[#173b2c] text-white text-xs font-semibold px-4 py-2 rounded-t-lg shadow-lg transition-colors"
      >
        <MessageCircle className="w-3.5 h-3.5" />
        <span>Talk to a Counsellor</span>
      </button>
    </div>
  );
};
