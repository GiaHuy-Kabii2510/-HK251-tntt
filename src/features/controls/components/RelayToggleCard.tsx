// src/features/controls/components/RelayToggleCard.tsx
import React, { useState, useCallback } from 'react';

interface RelayToggleCardProps {
    name: string;
    initialIsOn?: boolean; 
    sendCommand: (cmd: string) => void;
    onCommand: string;
    offCommand: string;
}

const RelayToggleCard: React.FC<RelayToggleCardProps> = ({ 
    name, 
    initialIsOn = false, 
    sendCommand, 
    onCommand, 
    offCommand 
}) => {
    const [isOn, setIsOn] = useState(initialIsOn);

    const handleToggle = useCallback(() => {
        const newState = !isOn;
        setIsOn(newState);
        sendCommand(newState ? onCommand : offCommand);
    }, [isOn, onCommand, offCommand, sendCommand]);

    const statusClass = isOn ? 'status-on' : 'status-off';

    return (
        <div className="relay-toggle-card">
            <span className="relay-name">{name}</span>
            
            <div className="relay-toggle-control-group">
                <span className={`toggle-status ${statusClass}`}>
                    {isOn ? 'ON' : 'OFF'}
                </span>
                
                <label className="toggle-switch-container">
                    <input 
                        type="checkbox" 
                        checked={isOn} 
                        onChange={handleToggle} 
                        className="toggle-input" 
                    />
                    <span className="toggle-slider"></span>
                </label>
            </div>
        </div>
    );
};

export default RelayToggleCard;