import React, { type InputHTMLAttributes,type ReactNode } from 'react';
import './GlassInput.css';

interface GlassInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    
    icon?: ReactNode; 
    
    type?: 'text' | 'password' | 'email' | 'search';
}

const GlassInput: React.FC<GlassInputProps> = ({ 
    icon, 
    className, 
    ...rest 
}) => {
    
    const inputClasses = `glass-input ${className || ''}`;

    return (
        <div className="glass-input-group">
            <input 
                className={inputClasses}
                {...rest} 
            />
            {icon && (
                <span className="input-icon">
                    {icon}
                </span>
            )}
        </div>
    );
};

export default GlassInput;