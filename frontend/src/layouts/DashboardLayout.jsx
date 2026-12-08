import React from 'react';
import { Link } from 'react-router-dom';
import { LogOut, Home, Users, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { StatusBadge } from '../components/common/StatusBadge';
import { useAuth } from '../hooks/useAuth';

export const DashboardLayout = ({
  title,
  subtitle,
  tabs = [],
  activeTab,
  onTabChange,
  headerActions,
  children,
}) => {
  const { user, logoutUser } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-[#faf6f3] text-[#2f2f2f]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandLogo size="sm" to="/" />
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f1f7f5] border border-[#bfdacf] text-[#174638] text-xs font-semibold capitalize">
              <ShieldCheck className="w-3.5 h-3.5 text-[#1f6e58]" />
              {user?.role} Dashboard
            </span>
            {user?.role === 'counsellor' && user?.status === 'pending' && (
              <StatusBadge status="Pending" />
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-slate-600 hover:bg-stone-100 transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Portal Home</span>
            </Link>
            <Link
              to="/counsellors"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-slate-600 hover:bg-stone-100 transition-colors"
            >
              <Users className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Counsellors</span>
            </Link>
            <div className="h-5 w-[1px] bg-stone-200 hidden sm:block" />
            <span className="hidden md:inline text-xs font-semibold text-slate-700 max-w-[160px] truncate">
              {user?.fullName}
            </span>
            <button
              type="button"
              onClick={logoutUser}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-stone-300 text-xs font-semibold text-slate-700 hover:bg-stone-50 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Dashboard Heading & Actions */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2f2f2f] tracking-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-1 text-xs sm:text-sm text-slate-500">{subtitle}</p>
            )}
          </div>
          {headerActions && <div className="flex items-center gap-3">{headerActions}</div>}
        </div>

        {/* Navigation Tabs */}
        {tabs.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 border-b border-stone-200/80">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-[#1f6e58] text-white shadow-xs'
                      : 'bg-white text-slate-600 border border-stone-200/80 hover:border-stone-300 hover:text-slate-900'
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  <span>{tab.label}</span>
                  {typeof tab.badge === 'number' && tab.badge > 0 && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-[#f4e6dd] text-[#eb6c44]'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Active View Body */}
        {children}
      </div>
    </div>
  );
};
