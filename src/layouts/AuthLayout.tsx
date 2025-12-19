// src/layouts/AuthLayout.tsx
import React, {type ReactNode } from 'react';
import '../styles/pages/_login.css'; 

interface AuthLayoutProps {
    children: ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
    return (
        <div className="login-page"> 
            {children}
        </div>
    );
};

export default AuthLayout;