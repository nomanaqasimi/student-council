import React from 'react';
import { AuthLayout } from '../layouts/AuthLayout';
import { LoginForm } from '../components/auth/LoginForm';

export const Login = () => {
  return (
    <AuthLayout
      title="Login to CampusWell"
      subtitle="Enter your campus email and password to access your account."
    >
      <LoginForm />
    </AuthLayout>
  );
};

export default Login;
