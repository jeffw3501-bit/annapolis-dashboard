"use client"

import { useEffect, useState } from 'react';
import { Cloud, CloudRain, Sun, Thermometer, Wind } from 'lucide-react';
import axios from 'axios';

interface WeatherData {
    temp: number;
    unit: string;
    shortForecast: string;
    precipitationChance: number;
    detailedForecast: string;
    source?: string;
}

export default function WeatherWidget() {
    const [data, setData] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchWeather = async () => {
            try {
                const res = await axios.get('/api/weather');
                setData(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchWeather();
        // Refresh every 30 mins
        const interval = setInterval(fetchWeather, 30 * 60 * 1000);
        return () => clearInterval(interval);
    }, []);

    if (loading) return <div className="animate-pulse bg-white/5 rounded-xl h-48 w-full"></div>;
    if (!data) return <div className="text-red-400">Weather Unavailable</div>;

    return (
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 text-white shadow-lg overflow-hidden relative border border-white/10">
            <div className="flex flex-col items-center text-center gap-4">
                <div className="flex items-center gap-2 mb-2">
                    <div className="p-1.5 rounded-md bg-white/10 text-blue-200">
                        <Cloud className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-white">Leonardtown, MD</h3>
                </div>
                <div className="flex items-center justify-center gap-3">
                    {data.precipitationChance > 30 ? (
                        <CloudRain className="w-10 h-10 text-blue-200" />
                    ) : (
                        <Sun className="w-10 h-10 text-yellow-300" />
                    )}
                    <span className="text-4xl font-bold">{data.temp}°{data.unit}</span>
                </div>
                <div className="bg-white/10 rounded-lg p-2 w-full">
                    <p className="text-base font-medium">{data.shortForecast}</p>
                    <div className="text-xs opacity-70 mt-1 flex items-center justify-center gap-1">
                        <Wind className="w-3 h-3" />
                        <span>Precip: {data.precipitationChance}%</span>
                    </div>
                </div>
            </div>
            <div className="mt-4 text-sm opacity-90 border-t border-white/20 pt-2">
                <span className="font-bold text-yellow-300 mr-2">{data.source === 'JB Weather' ? "JB's Forecast:" : "Forecast:"}</span>
                {data.detailedForecast}
            </div>
        </div >
    );
}
