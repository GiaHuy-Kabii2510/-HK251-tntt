// src/components/common/SideBar.tsx
import React from 'react';
import '../../styles/modules/_sidebar.css';
interface SidebarProps {
    onLogout: () => void;
}

interface StatusDotProps {
    color: string;
}
const StatusDot: React.FC<StatusDotProps> = ({ color }) => (
    <span className="status-dot" style={{ backgroundColor: color }}></span>
);

const SideBar: React.FC<SidebarProps> = ({ onLogout }) => {
    
    interface NavLinkProps {
        title: string;
        isActive?: boolean;
        indicatorColor?: string;
    }

    const NavLink: React.FC<NavLinkProps> = ({ title, isActive = false, indicatorColor = '#000000ff'}) => (
        <li className={`nav-item ${isActive ? 'active' : ''}`}>
            <a href="" className="nav-link">
                <StatusDot color={indicatorColor} />
                <span>{title}</span>
            </a>
        </li>
    );

    return (
        <div className="dashboard-sidebar">
            <div className="sidebar-header">
                <div className="logo-container">
                    <img src="/bk-logo.png" alt="BK TP.HCM Logo" />
                </div>
            </div>
            <div className="sidebar-nav-container" style={{ flexGrow: 1 }}>
                <nav className="main-nav-menu">
                    <ul>
                        <NavLink title="IoT Dashboard" isActive={true} indicatorColor="#00c73cff"/>
                    </ul>
                </nav>
            </div>

            <div className="sidebar-footer">
                <button onClick={onLogout} className="logout-button">
                    LOG OUT
                </button>
            </div>
        </div>
    );
};

export default SideBar;