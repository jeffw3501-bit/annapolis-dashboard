"use client"

import { useEffect, useState } from 'react';
import axios from 'axios';
import { Activity } from 'lucide-react';

interface WeatherData {
    temp: number;
    precipitationChance: number;
}

export default function MilliesRunWidget() {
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
        const interval = setInterval(fetchWeather, 30 * 60 * 1000);
        return () => clearInterval(interval);
    }, []);

    if (loading) return <div className="animate-pulse bg-white/5 rounded-xl h-40 w-full"></div>;
    if (!data) return <div className="text-red-400">Run Report Unavailable</div>;

    // Logic
    let status: 'green' | 'yellow' | 'red' = 'green';
    let message = "Perfect conditions for a run!";

    // Check Red conditions
    if (data.precipitationChance > 60 || data.temp < 20 || data.temp > 95) {
        status = 'red';
        message = "Not a good time to run. " +
            (data.precipitationChance > 60 ? "High chance of rain." :
                data.temp < 20 ? "Too cold!" : "Too hot!");
    }
    // Check Yellow conditions (if not already red)
    else if (data.precipitationChance >= 30 || data.temp < 45 || data.temp > 85) {
        status = 'yellow';
        message = "Proceed with caution. " +
            (data.precipitationChance >= 30 ? "Chance of rain." :
                data.temp < 45 ? "Dress warm!" : "It's a bit warm.");
    }

    const colorMap = {
        green: 'bg-green-500',
        yellow: 'bg-yellow-400',
        red: 'bg-red-500'
    };

    const glowMap = {
        green: 'shadow-[0_0_20px_rgba(34,197,94,0.6)]',
        yellow: 'shadow-[0_0_20px_rgba(250,204,21,0.6)]',
        red: 'shadow-[0_0_20px_rgba(239,68,68,0.6)]'
    };

    return (
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-4 text-white shadow-lg border border-white/10 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="flex flex-col items-center text-center mb-2">
                <div className="flex items-center gap-2 mb-1">
                    <div className="p-1.5 rounded-md bg-white/10 text-green-400">
                        <Activity className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold">Millie's Run Report</h3>
                </div>
                <span className="text-[10px] italic font-light text-slate-300">
                    Your outdoor activity tracker (1hr)
                </span>
            </div>

            <div className={`w-20 h-20 rounded-full ${colorMap[status]} ${glowMap[status]} flex items-center justify-center mb-2 transition-all duration-500 shrink-0 overflow-hidden border-2 border-white/20`}>
                <img
                    src={
                        status === 'green' ? '/images/millie/running.png' :
                            status === 'yellow' ? '/images/millie/coat.png' :
                                '/images/millie/sleeping.png'
                    }
                    alt={status}
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="text-center">
                <p className="font-bold text-sm mb-1 leading-tight">{message}</p>
                <div className="text-[10px] opacity-70 flex gap-3 justify-center">
                    <span>Temp: {data.temp}°</span>
                    <span>Precip: {data.precipitationChance}%</span>
                </div>
            </div>
        </div>
    );
}
