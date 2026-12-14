import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, LayoutDashboard, CalendarCheck, Moon, Sun } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../context/ThemeContext';

export const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const dashboardPath =
    user?.role === 'admin'
      ? '/admin'
      : user?.role === 'counsellor'
      ? '/counsellor'
      : '/student';

  const handleLogout = () => {
    logoutUser();
    setMobileOpen(false);
    navigate('/');
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive
        ? 'text-[#1f6e58] dark:text-sage-400 font-semibold'
        : 'text-muted hover:text-foreground'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-card border-b border-border transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <BrandLogo size="sm" to="/" />

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/counsellors" className={navLinkClass}>
            Find Counsellors
          </NavLink>
          {isAuthenticated && (
            <NavLink to={dashboardPath} className={navLinkClass}>
              My Dashboard
            </NavLink>
          )}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link
                to={dashboardPath}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#f1f7f5] dark:bg-sage-800/40 text-[#1f6e58] dark:text-sage-200 text-xs font-semibold border border-[#bfdacf] dark:border-border hover:bg-[#dfede8] dark:hover:bg-sage-800/60 transition-colors"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span className="capitalize">{user.role} Portal</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-border text-xs font-semibold text-muted hover:bg-background hover:text-foreground transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-semibold text-foreground hover:text-[#1f6e58] dark:hover:text-sage-400 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/counsellors"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#eb6c44] hover:bg-[#e15e35] text-white text-xs font-bold uppercase tracking-wider shadow-xs transition-colors"
              >
                <CalendarCheck className="w-3.5 h-3.5" />
                <span>Book Session</span>
              </Link>
            </>
          )}

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-full text-foreground hover:bg-background border border-transparent hover:border-border transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="md:hidden flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-lg text-foreground hover:bg-background"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 rounded-lg text-muted hover:bg-background hover:text-foreground"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-card border-b border-border px-4 py-4 space-y-3">
          <div className="flex flex-col space-y-2">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="py-1.5 text-sm font-medium text-foreground"
            >
              Home
            </Link>
            <Link
              to="/counsellors"
              onClick={() => setMobileOpen(false)}
              className="py-1.5 text-sm font-medium text-foreground"
            >
              Find Counsellors
            </Link>
            {isAuthenticated && (
              <Link
                to={dashboardPath}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-semibold text-[#1f6e58] dark:text-sage-400"
              >
                My Dashboard ({user.role})
              </Link>
            )}
          </div>
          <div className="pt-2 border-t border-border flex flex-col gap-2">
            {isAuthenticated ? (
              <button
                type="button"
                onClick={handleLogout}
                className="w-full py-2.5 rounded-full border border-border text-xs font-semibold text-foreground"
              >
                Sign Out
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="w-full py-2.5 text-center rounded-full border border-border text-xs font-semibold text-foreground"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="w-full py-2.5 text-center rounded-full bg-[#eb6c44] text-white text-xs font-bold uppercase tracking-wider"
                >
                  Create Account
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
