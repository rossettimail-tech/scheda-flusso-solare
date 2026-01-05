
export enum SystemStatus {
  ONLINE = 'ONLINE',
  OFFLINE = 'OFFLINE',
  ERROR = 'ERROR',
}

export interface PhotovoltaicDataPoint {
  time: string;
  production: number; 
  production1: number; 
  production2: number; 
  consumption: number; 
}

export interface BatteryStatus {
  percentage: number;
  power: number; 
  voltage: number; 
  amperage: number; 
}

export interface MpptStatus {
  voltage: number; 
  amperage: number; 
  wattage: number; 
}

export interface DataSummary {
  totalProduction: number;
  totalConsumption: number;
  energyToGrid: number;
  energyFromGrid: number;
  peakProduction: {
    value: number;
    time: string;
  };
  peakConsumption: {
    value: number;
    time: string;
  };
}

export interface Insight {
  title: string;
  suggestion: string;
}

export interface HAConfig {
  url: string;
  token: string;
  entities: {
    pvPower1: string;
    pvPower2: string;
    batterySoc: string;
    batteryPower: string;
    batteryVoltage: string;
    consumption: string;
    gridPower: string;
  };
}
