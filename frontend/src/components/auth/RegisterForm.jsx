import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, ChevronRight, AlertCircle } from 'lucide-react';
import { InputField } from '../common/InputField';
import { PasswordField } from '../common/PasswordField';
import { PrimaryButton } from '../common/PrimaryButton';
import { SocialLoginButton } from '../common/SocialLoginButton';
import { Checkbox } from '../common/Checkbox';
import { RoleSelector } from './RoleSelector';
import { useAuth } from '../../hooks/useAuth';

export const RegisterForm = () => {
  const navigate = useNavigate();
  const { registerUser, isLoading } = useAuth();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student',
    agreeTerms: false,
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

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Min 6 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Confirm password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (formData.role !== 'student' && formData.role !== 'counsellor') {
      newErrors.role = 'Please select Student or Counsellor';
    }

    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'Please accept the Terms of Service & Privacy Policy';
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

  const handleRoleSelect = (role) => {
    setFormData((prev) => ({ ...prev, role }));
    if (errors.role) setErrors((prev) => ({ ...prev, role: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const result = await registerUser(formData);
    if (result.success) {
      navigate(result.user.role === 'counsellor' ? '/counsellor' : '/student');
    } else {
      setAuthError(result.error || 'Registration failed.');
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      {authError && (
        <div className="p-2.5 rounded-lg border bg-rose-50 border-rose-200 text-rose-700 text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{authError}</span>
        </div>
      )}

      {/* Role Selector (Student & Counsellor only) */}
      <RoleSelector
        selectedRole={formData.role}
        onSelectRole={handleRoleSelect}
      />
      {errors.role && (
        <p className="text-[11px] text-rose-600 font-medium">{errors.role}</p>
      )}

      {/* Full Name */}
      <InputField
        id="register-name"
        name="fullName"
        type="text"
        placeholder="Full name"
        icon={User}
        value={formData.fullName}
        onChange={handleChange}
        error={errors.fullName}
        autoComplete="name"
      />

      {/* Email Address */}
      <InputField
        id="register-email"
        name="email"
        type="email"
        placeholder="Campus email address"
        icon={Mail}
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        autoComplete="email"
      />

      {/* Password & Confirm Password */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <PasswordField
          id="register-password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          autoComplete="new-password"
        />

        <PasswordField
          id="register-confirm-password"
          name="confirmPassword"
          placeholder="Confirm password"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />
      </div>

      {/* Terms */}
      <div>
        <Checkbox
          id="agreeTerms"
          name="agreeTerms"
          checked={formData.agreeTerms}
          onChange={handleChange}
          label={
            <span className="text-[11px] sm:text-xs text-muted">
              I agree to the{' '}
              <a
                href="#terms"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Terms of Service: Counselling records are strictly confidential.');
                }}
                className="font-semibold text-[#1f6e58] dark:text-sage-400 hover:underline"
              >
                Terms of Service
              </a>{' '}
              &amp;{' '}
              <a
                href="#privacy"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Privacy Policy: Protected under institutional wellness privacy standards.');
                }}
                className="font-semibold text-[#1f6e58] dark:text-sage-400 hover:underline"
              >
                Privacy Policy
              </a>
            </span>
          }
        />
        {errors.agreeTerms && (
          <p className="mt-1 text-[11px] text-rose-600 font-medium">
            {errors.agreeTerms}
          </p>
        )}
      </div>

      {/* Submit */}
      <div className="pt-0.5 space-y-2">
        <PrimaryButton type="submit" isLoading={isLoading}>
          Create {formData.role === 'counsellor' ? 'Counsellor' : 'Student'} Account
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

      {/* Google + Login Link */}
      <div className="space-y-2">
        <SocialLoginButton
          onClick={() =>
            setAuthError('Google sign-up is not configured yet. Please register with email and password.')
          }
          label="Continue with Google"
        />

        <button
          type="button"
          onClick={() => navigate('/login')}
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-card py-2.5 px-5 text-sm font-medium text-foreground transition-all duration-150 hover:bg-background hover:border-muted focus:outline-none"
        >
          <span>Already have an account? Login</span>
          <ChevronRight className="w-4 h-4 text-muted" />
        </button>
      </div>
    </form>
  );
};
