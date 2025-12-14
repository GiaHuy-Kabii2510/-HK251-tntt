// App.tsx
import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage'; 

const checkAuthStatus = (): boolean => {
    return localStorage.getItem('isLoggedIn') === 'true'; 
};

const ProtectedRoute: React.FC<{ element: React.ReactNode }> = ({ element }) => {
    const isAuthenticated = checkAuthStatus();
    return isAuthenticated ? <>{element}</> : <Navigate to="/login" replace />;
};

const ForcedLogoutAndRedirect: React.FC = () => {
    
    useEffect(() => {
        const isAuthenticated = checkAuthStatus();

        if (isAuthenticated) {
            localStorage.removeItem('isLoggedIn');
            console.log("Forced logout executed via browser back navigation or direct access to /login while logged in.");
        }
    }, []);

    return <LoginPage />;
};


const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                
                <Route path="/login" element={<ForcedLogoutAndRedirect />} />
                
                <Route path="/dashboard" element={<ProtectedRoute element={<DashboardPage />} />} />
                
                <Route path="*" element={<Navigate to="/login" replace />} />

            </Routes>
        </BrowserRouter>
    );
};

export default App;