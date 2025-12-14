// src/features/auth/pages/LoginPage.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../layouts/AuthLayout';
import AuthCard from '../features/auth/components/Authcard';
import '../styles/pages/_login.css';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  const handleLoginSuccess = () => {
    localStorage.setItem('isLoggedIn', 'true');
    navigate('/dashboard');
  };

  return (
    <div className="login-page">
      <AuthLayout>
        <AuthCard onLoginSuccess={handleLoginSuccess} />
      </AuthLayout>
    </div>
  );
};

export default LoginPage;
