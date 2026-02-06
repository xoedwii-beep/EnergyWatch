export type SupplyStatus = 'Normal' | 'High Load' | 'Outage';

export interface AreaData {
    id: string;
    name: string;
    dailyUsage: number; // kWh
    monthlyUsage: number; // kWh
    peakLoad: number; // kW
    status: SupplyStatus;
    lastOutage?: string;
}

export interface OutageLog {
    id: string;
    areaId: string;
    areaName: string;
    startTime: string;
    endTime?: string;
    duration: string;
    reason: string;
}

export const areas: AreaData[] = [
    { id: '1', name: 'Manufacturing Site A', dailyUsage: 450, monthlyUsage: 12500, peakLoad: 55, status: 'Normal' },
    { id: '2', name: 'IT Data Center', dailyUsage: 890, monthlyUsage: 26000, peakLoad: 120, status: 'High Load' },
    { id: '3', name: 'Corporate Office', dailyUsage: 210, monthlyUsage: 6200, peakLoad: 35, status: 'Normal' },
    { id: '4', name: 'Logistics Hub', dailyUsage: 340, monthlyUsage: 9800, peakLoad: 48, status: 'Outage', lastOutage: '2026-02-06 14:30' },
    { id: '5', name: 'R&D Lab', dailyUsage: 150, monthlyUsage: 4500, peakLoad: 25, status: 'Normal' },
    { id: '6', name: 'Warehouse B', dailyUsage: 180, monthlyUsage: 5100, peakLoad: 28, status: 'Normal' },
];

export const outageLog: OutageLog[] = [
    { id: 'o1', areaId: '4', areaName: 'Logistics Hub', startTime: '2026-02-06T14:30:00Z', duration: 'Ongoing', reason: 'Transformer Maintenance' },
    { id: 'o2', areaId: '2', areaName: 'IT Data Center', startTime: '2026-02-05T09:15:00Z', endTime: '2026-02-05T10:45:00Z', duration: '1h 30m', reason: 'Grid Overload' },
    { id: 'o3', areaId: '1', areaName: 'Manufacturing Site A', startTime: '2026-02-04T22:00:00Z', endTime: '2026-02-04T23:15:00Z', duration: '1h 15m', reason: 'Scheduled Maintenance' },
];

export const hourlyStats = [
    { hour: '00:00', usage: 120 }, { hour: '02:00', usage: 100 }, { hour: '04:00', usage: 90 },
    { hour: '06:00', usage: 150 }, { hour: '08:00', usage: 320 }, { hour: '10:00', usage: 450 },
    { hour: '12:00', usage: 480 }, { hour: '14:00', usage: 510 }, { hour: '16:00', usage: 490 },
    { hour: '18:00', usage: 420 }, { hour: '20:00', usage: 350 }, { hour: '22:00', usage: 220 },
];

export const monthlyStats = [
    { month: 'Sep', usage: 52000 }, { month: 'Oct', usage: 54000 }, { month: 'Nov', usage: 59000 },
    { month: 'Dec', usage: 65000 }, { month: 'Jan', usage: 62000 }, { month: 'Feb', usage: 58000 },
];

export const recommendations = [
    { title: 'Peak Load Shifting', description: 'Move heavy machinery operation to 22:00 - 06:00 for Site A.', impact: 'High' },
    { title: 'Cooling Optimization', description: 'Data Center thermostat adjustment could save 5% on monthly costs.', impact: 'Medium' },
    { title: 'Lighting Upgrade', description: 'Replace warehouse B lighting with LED sensors.', impact: 'Low' },
];
