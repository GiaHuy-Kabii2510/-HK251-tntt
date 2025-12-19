import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout'; 
import DataCard from '../components/common/DataCard';
import RelayToggleCard from '../features/controls/components/RelayToggleCard';

import { 
    mapAnalogToUnits, 
    getTempColor, 
    getHumidityColor,
    type SensorData 
} from '../utils/sensorUtils';

import '../styles/pages/_dashboard.css';

// TỰ ĐỘNG NHẬN DIỆN ĐỊA CHỈ: 
const WS_IP = window.location.hostname === 'localhost' ? 'localhost' : '192.168.4.1';
const WS_PORT = 81; 
const WS_URL = `ws://${WS_IP}:${WS_PORT}/`; 

const ThermometerIcon: React.FC<{ color: string }> = ({ color }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 14V4a2 2 0 0 0-4 0v10a2 2 0 0 0 4 0z"></path>
        <path d="M14 14a2 2 0 1 1-4 0"></path>
        <path d="M10 4h4"></path>
        <circle cx="12" cy="18" r="3"></circle>
    </svg>
);

const HumidityIcon: React.FC<{ color: string }> = ({ color }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20"></path>
        <path d="M12 4a8 8 0 0 0-8 8c0 5 8 10 8 10s8-5 8-10a8 8 0 0 0-8-8z"></path>
        <path d="M12 12v6"></path>
    </svg>
);

type Tab = 'overview' | 'temperature' | 'humidity' | 'relays';

const DashboardPage: React.FC = () => {
    const navigate = useNavigate();
    const [ws, setWs] = useState<WebSocket | null>(null);
    const [rawData, setRawData] = useState<SensorData>({ a32: null, a33: null });
    const [connectionStatus, setConnectionStatus] = useState<'Connecting' | 'Connected' | 'Error'>('Connecting');
    const [activeTab, setActiveTab] = useState<Tab>('overview'); 

    useEffect(() => {
        const socket = new WebSocket(WS_URL);
        setWs(socket);

        socket.onopen = () => {
            console.log(`[WS] Connected to ${WS_URL}`);
            setConnectionStatus('Connected');
        };

        socket.onmessage = (event) => {
            try {
                const data: SensorData = JSON.parse(event.data);
                if (data && (typeof data.a32 !== 'undefined' || typeof data.a33 !== 'undefined')) {
                    setRawData(data);
                }
            } catch (e) {
                console.warn('[WS] Data received:', event.data);
            }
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

    const { displayData, activeTempColor, activeHumidityColor } = useMemo(() => {
        const displayData = mapAnalogToUnits(rawData);
        const tempValueNum = parseFloat(displayData.temp);
        const humidityValueNum = parseFloat(displayData.humidity);
        const defaultColor = '#6c757d';
        
        return { 
            displayData, 
            activeTempColor: isNaN(tempValueNum) ? defaultColor : getTempColor(tempValueNum), 
            activeHumidityColor: isNaN(humidityValueNum) ? defaultColor : getHumidityColor(humidityValueNum) 
        };
    }, [rawData]);

    const { tempWidget, humidityWidget, relayControlWidgets } = useMemo(() => {
        const tempWidget = (
            <DataCard title="Nhiệt độ" mainValue={displayData.temp} unit="°C" icon={<ThermometerIcon color={activeTempColor} />} valueColor={activeTempColor} />
        );
        const humidityWidget = (
            <DataCard title="Độ ẩm" mainValue={displayData.humidity} unit="%" icon={<HumidityIcon color={activeHumidityColor} />} valueColor={activeHumidityColor} />
        );
        const relayControlWidgets = (
            <div className="relay-controls-panel"> 
                <h3 className="panel-title">Điều khiển cửa</h3>
                <div className="relay-control-box">
                    <RelayToggleCard name="Cửa chính " sendCommand={sendCommand} onCommand="relay1_on" offCommand="relay1_off" initialIsOn={false} />
                    <RelayToggleCard name="Đèn phòng " sendCommand={sendCommand} onCommand="relay2_on" offCommand="relay2_off" initialIsOn={false} />
                </div>
            </div>
        );
        return { tempWidget, humidityWidget, relayControlWidgets };
    }, [displayData, activeTempColor, activeHumidityColor, sendCommand]);

    const renderContent = useCallback(() => {
        switch (activeTab) {
            case 'overview':
                return (
                    <div className="sensor-and-relay-row full-width-layout">
                        <div className="sensor-data-column">{tempWidget}{humidityWidget}</div>
                        {relayControlWidgets} 
                    </div>
                );
            case 'temperature': return <div className="sensor-and-relay-row single-column-layout">{tempWidget}</div>;
            case 'humidity': return <div className="sensor-and-relay-row single-column-layout">{humidityWidget}</div>;
            case 'relays': return <div className="sensor-and-relay-row single-column-layout">{relayControlWidgets}</div>;
            default: return null;
        }
    }, [activeTab, tempWidget, humidityWidget, relayControlWidgets]);

    return (
        <DashboardLayout onLogout={handleLogout}>
            <div className="header-tab-bar">
                <span className={`connection-status ${connectionStatus}`}>Kết nối: {connectionStatus}</span>
                <button className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>Tổng quan</button>
                <button className={`tab-button ${activeTab === 'relays' ? 'active' : ''}`} onClick={() => setActiveTab('relays')}>Mở cửa</button>
            </div>
            <div className="tab-content-container">{renderContent()}</div>
        </DashboardLayout>
    );
};

export default DashboardPage;