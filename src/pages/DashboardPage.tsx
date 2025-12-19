import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout'; 
import RelayToggleCard from '../features/controls/components/RelayToggleCard';
import '../styles/pages/_dashboard.css';

// CẤU HÌNH KẾT NỐI
const WS_IP = window.location.hostname === 'localhost' ? 'localhost' : '192.168.4.1';
const WS_PORT = 81; 
const WS_URL = `ws://${WS_IP}:${WS_PORT}/`; 

const DashboardPage: React.FC = () => {
    const navigate = useNavigate();
    const [ws, setWs] = useState<WebSocket | null>(null);
    const [connectionStatus, setConnectionStatus] = useState<'Connecting' | 'Connected' | 'Error'>('Connecting');

    // Khởi tạo kết nối WebSocket
    useEffect(() => {
        const socket = new WebSocket(WS_URL);
        setWs(socket);

        socket.onopen = () => {
            console.log(`[WS] Connected to ${WS_URL}`);
            setConnectionStatus('Connected');
        };

        socket.onerror = () => {
            setConnectionStatus('Error');
        };

        socket.onclose = () => {
            setConnectionStatus('Error');
            // Thử kết nối lại sau 3 giây nếu mất kết nối
            setTimeout(() => navigate(0), 3000); 
        };

        return () => socket.close();
    }, [navigate]); 

    // Hàm gửi lệnh điều khiển relay
    const sendCommand = useCallback((command: string) => {
        if (ws && ws.readyState === WebSocket.OPEN) {
            ws.send(command);
            console.log(`[WS] Sent: ${command}`);
        }
    }, [ws]); 

    const handleLogout = useCallback(() => {
        localStorage.removeItem('isLoggedIn');
        navigate('/login');
    }, [navigate]);

    // Render giao diện điều khiển
    const relayControlWidgets = useMemo(() => (
        <div className="relay-controls-panel"> 
            <h3 className="panel-title">Điều khiển thiết bị</h3>
            <div className="relay-control-box">
                <RelayToggleCard 
                    name="Cửa chính" 
                    sendCommand={sendCommand} 
                    onCommand="relay1_on" 
                    offCommand="relay1_off" 
                    initialIsOn={false} 
                />
                <RelayToggleCard 
                    name="Đèn phòng" 
                    sendCommand={sendCommand} 
                    onCommand="relay2_on" 
                    offCommand="relay2_off" 
                    initialIsOn={false} 
                />
            </div>
        </div>
    ), [sendCommand]);

    return (
        <DashboardLayout onLogout={handleLogout}>
            <div className="header-tab-bar">
                <span className={`connection-status ${connectionStatus}`}>
                    Trạng thái kết nối: {connectionStatus}
                </span>
            </div>

            <div className="tab-content-container">
                <div className="sensor-and-relay-row single-column-layout">
                    {relayControlWidgets}
                </div>
            </div>
        </DashboardLayout>
    );
};

export default DashboardPage;