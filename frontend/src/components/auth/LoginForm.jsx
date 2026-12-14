import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, ChevronRight, AlertCircle } from 'lucide-react';
import { InputField } from '../common/InputField';
import { PasswordField } from '../common/PasswordField';
import { PrimaryButton } from '../common/PrimaryButton';
import { SocialLoginButton } from '../common/SocialLoginButton';
import { Checkbox } from '../common/Checkbox';
import { useAuth } from '../../hooks/useAuth';

export const LoginForm = () => {
  const navigate = useNavigate();
  const { loginUser, isLoading } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const [showColdStartHint, setShowColdStartHint] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      setShowColdStartHint(false);
      return;
    }
    const timer = setTimeout(() => setShowColdStartHint(true), 3500);
    return () => clearTimeout(timer);
  }, [isLoading]);

  const routeByRole = (role) => {
    if (role === 'admin') return navigate('/admin');
    if (role === 'counsellor') return navigate('/counsellor');
    return navigate('/student');
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (authError) setAuthError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const result = await loginUser(formData);
    if (result.success) {
      routeByRole(result.user.role);
    } else {
      setAuthError(result.error || 'Unable to sign in.');
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
      {authError && (
        <div className="p-3 rounded-lg border bg-rose-50 border-rose-200 text-rose-700 text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{authError}</span>
        </div>
      )}

      {/* Email Address */}
      <InputField
        id="login-email"
        name="email"
        type="email"
        placeholder="Email address"
        icon={Mail}
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        autoComplete="email"
      />

      {/* Password */}
      <PasswordField
        id="login-password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        error={errors.password}
        autoComplete="current-password"
      />

      {/* Remember Me & Forgot Password */}
      <div className="flex items-center justify-between pt-0.5">
        <Checkbox
          id="rememberMe"
          name="rememberMe"
          checked={formData.rememberMe}
          onChange={handleChange}
          label="Remember me"
        />

        <button
          type="button"
          onClick={() =>
            alert('Password reset link feature will send via email once backend is connected.')
          }
          className="text-xs font-semibold text-[#1f6e58] dark:text-sage-400 hover:text-[#174638] dark:hover:text-sage-200 hover:underline focus:outline-none"
        >
          Forgot Password?
        </button>
      </div>

      {/* Continue CTA */}
      <div className="pt-0.5 space-y-2">
        <PrimaryButton type="submit" isLoading={isLoading}>
          Continue
        </PrimaryButton>
        {showColdStartHint && (
          <p className="text-[11px] text-center text-muted">
            Waking up server (free-tier cold start can take up to ~45s)...
          </p>
        )}
      </div>

      {/* OR Divider */}
      <div className="relative flex items-center justify-center py-0.5">
        <div className="w-full border-t border-border" />
        <span className="bg-card px-3 text-[11px] font-medium uppercase tracking-wider text-muted absolute">
          OR
        </span>
      </div>

      {/* Social & Register Switch */}
      <div className="space-y-2">
        <SocialLoginButton
          onClick={() =>
            setAuthError('Google sign-in is not configured yet. Please sign in with email and password.')
          }
          label="Continue with Google"
        />

        <button
          type="button"
          onClick={() => navigate('/register')}
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-card py-2.5 px-5 text-sm font-medium text-foreground transition-all duration-150 hover:bg-background hover:border-muted focus:outline-none"
        >
          <span>Create new account</span>
          <ChevronRight className="w-4 h-4 text-muted" />
        </button>
      </div>

      {/* Quick Demo Role Switcher */}
      {/* <div className="pt-2 border-t border-stone-100">
        <p className="text-[11px] font-semibold text-center text-slate-500 mb-2">
          Quick Demo Portal Access
        </p>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => handleDemoAccess('student')}
            className="py-1.5 px-2 rounded-lg bg-[#f1f7f5] hover:bg-[#dfede8] text-[#174638] text-[11px] font-semibold border border-[#bfdacf] transition-colors"
          >
            Student
          </button>
          <button
            type="button"
            onClick={() => handleDemoAccess('counsellor')}
            className="py-1.5 px-2 rounded-lg bg-[#f1f7f5] hover:bg-[#dfede8] text-[#174638] text-[11px] font-semibold border border-[#bfdacf] transition-colors"
          >
            Counsellor
          </button>
          <button
            type="button"
            onClick={() => handleDemoAccess('admin')}
            className="py-1.5 px-2 rounded-lg bg-[#fdf1ec] hover:bg-[#f9e1d7] text-[#cb4d26] text-[11px] font-semibold border border-[#f5cbbd] transition-colors"
          >
            Admin
          </button>
        </div> */}
      {/* </div> */}
    </form>
  );
};
