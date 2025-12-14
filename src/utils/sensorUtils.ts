// src/utils/sensorUtils.ts

export const COLOR_RED = '#ef4444'; 
export const COLOR_YELLOW = '#f59e0b'; 
export const COLOR_BLUE = '#3b82f6';

export const COLOR_LIGHT_CYAN = '#99d9ea';
export const COLOR_MEDIUM_CYAN = '#00a8c7';
export const COLOR_DARK_CYAN = '#007e99';

export type SensorData = {
    a32: number | null;
    a33: number | null;
}

export const getTempColor = (tempValue: number): string => {
    if (tempValue > 30) return COLOR_RED; 
    if (tempValue >= 15 && tempValue <= 30) return COLOR_YELLOW;
    return COLOR_BLUE; 
};

export const getHumidityColor = (humidityValue: number): string => {
    if (humidityValue < 30) return COLOR_LIGHT_CYAN; 
    if (humidityValue >= 30 && humidityValue <= 60) return COLOR_MEDIUM_CYAN; 
    return COLOR_DARK_CYAN;
};

export const mapAnalogToUnits = (data: SensorData): { 
    temp: string; 
    temp_raw: number | null; 
    humidity: string; 
    humidity_raw: number | null;
} => {
    if (data.a32 === null || data.a33 === null) {
        return { temp: 'N/A', temp_raw: null, humidity: 'N/A', humidity_raw: null };
    }
    const MAX_TEMP_C = 50.0; 
    const MAX_HUMIDITY_PERCENT = 100.0;

    const tempValue = (data.a32 / 4095) * MAX_TEMP_C;
    const humidityValue = (data.a33 / 4095) * MAX_HUMIDITY_PERCENT;

    return {
        temp: tempValue.toFixed(1),
        temp_raw: data.a32,
        humidity: humidityValue.toFixed(1),
        humidity_raw: data.a33
    };
};