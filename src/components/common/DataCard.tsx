// src/components/common/DataCard.tsx

import React from 'react';

interface DataCardProps {
    title: string;
    
    mainValue: string | number; 
    unit: string;
    
    icon: React.ReactNode;
    valueColor?: string; 
    style?: React.CSSProperties; 
}

const DataCard: React.FC<DataCardProps> = ({ 
    title, 
    mainValue, 
    unit, 
    icon, 
    style, 
    valueColor 
}) => {
    
    const mainValueStyle: React.CSSProperties = {
        color: valueColor || 'var(--text-main)', 
    };

    return (
        <div className="data-card" style={style}>
            <div className="card-data-row"> 
                
                <div className="card-title-group">
                    <h3 className="card-title">{title}</h3>
                </div>

                <div className="card-value-group">
                    
                    <div className="current-value" style={mainValueStyle}>
                        <span className="value-number">{mainValue}</span>
                        <span className="value-unit">{unit}</span> 
                    </div>
                    
                    <div className="card-chart-placeholder">
                        {icon} 
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DataCard;