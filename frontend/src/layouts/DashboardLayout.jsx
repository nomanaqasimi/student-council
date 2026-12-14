import React from 'react';
import { Link } from 'react-router-dom';
import { LogOut, Home, Users, ShieldCheck, Moon, Sun } from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../context/ThemeContext';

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
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandLogo size="sm" to="/" />
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f1f7f5] dark:bg-sage-800/40 border border-[#bfdacf] dark:border-sage-700 text-[#174638] dark:text-sage-200 text-xs font-semibold capitalize">
              <ShieldCheck className="w-3.5 h-3.5 text-[#1f6e58] dark:text-sage-400" />
              {user?.role} Dashboard
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-muted hover:text-foreground hover:bg-background transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Portal Home</span>
            </Link>
            <Link
              to="/counsellors"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-muted hover:text-foreground hover:bg-background transition-colors"
            >
              <Users className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Counsellors</span>
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-background transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <div className="h-5 w-[1px] bg-border hidden sm:block" />
            <span className="hidden md:inline text-xs font-semibold text-foreground max-w-[160px] truncate">
              {user?.fullName}
            </span>
            <button
              type="button"
              onClick={logoutUser}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border text-xs font-semibold text-foreground hover:bg-background transition-colors"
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
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-1 text-xs sm:text-sm text-muted">{subtitle}</p>
            )}
          </div>
          {headerActions && <div className="flex items-center gap-3">{headerActions}</div>}
        </div>

        {/* Navigation Tabs */}
        {tabs.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 border-b border-border">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                    activeTab === tab.id
                      ? 'bg-[#1f6e58] text-white shadow-xs'
                      : 'bg-card text-muted border border-border hover:border-muted hover:text-foreground'
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  <span>{tab.label}</span>
                  {typeof tab.badge === 'number' && tab.badge > 0 && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-[#f4e6dd] dark:bg-coral-500/20 text-[#eb6c44] dark:text-orange-300'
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
