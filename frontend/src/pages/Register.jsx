import React from 'react';
import { AuthLayout } from '../layouts/AuthLayout';
import { RegisterForm } from '../components/auth/RegisterForm';

export const Register = () => {
  return (
    <AuthLayout
      title="Create your CampusWell account"
      subtitle="Join our confidential student counselling & guidance platform."
    >
      <RegisterForm />
    </AuthLayout>
  );
};

export default Register;
