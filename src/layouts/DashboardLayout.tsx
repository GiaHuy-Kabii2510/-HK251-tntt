// src/layouts/DashboardLayout.tsx
import React, { type ReactNode } from 'react';
import '../styles/modules/_layout.css'; 
import SideBar from '../components/common/SideBar'; 

interface DashboardLayoutProps {
    children: ReactNode;
    onLogout: () => void; 
}



const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, onLogout }) => {
    return (
        <div className="dashboard-layout-container">
            <SideBar onLogout={onLogout} />

            <div className="dashboard-main-content">
                {children}
            </div>
        </div>
    );
};

export default DashboardLayout;