"use client"

import { useEffect, useState } from 'react';
import axios from 'axios';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Waves } from 'lucide-react';

interface TidePrediction {
    t: string; // Time 2024-05-23 13:00
    v: string; // Value
}

export default function InteractiveTidesWidget() {
    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTides = async () => {
            try {
                const res = await axios.get('/api/tides');
                // Process data for chart
                // We want to show a 24h window starting from roughly now
                const now = new Date();
                const twentyFourHoursLater = new Date(now.getTime() + 24 * 60 * 60 * 1000);

                const chartData = res.data.predictions
                    .filter((p: any) => {
                        const t = new Date(p.t);
                        return t >= now && t <= twentyFourHoursLater;
                    })
                    .map((p: any) => ({
                        time: new Date(p.t).toLocaleTimeString([], { hour: 'numeric', hour12: true }),
                        value: parseFloat(p.v),
                        fullDate: p.t
                    }));

                setData(chartData);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchTides();
        const interval = setInterval(fetchTides, 60 * 60 * 1000);
        return () => clearInterval(interval);
    }, []);

    if (loading) return <div className="animate-pulse bg-white/5 rounded-xl h-64 w-full"></div>;

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white border border-emerald-200 p-2 rounded shadow-xl text-xs">
                    <p className="font-bold mb-1 text-slate-800">{label}</p>
                    <p className="text-teal-600 font-semibold">Level: {payload[0].value} ft</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="bg-emerald-50/90 backdrop-blur-md border border-emerald-200 rounded-xl p-4 text-slate-800 shadow-lg h-full flex flex-col">
            <div className="flex items-center gap-2 mb-4 border-b border-emerald-200/50 pb-2">
                <div className="p-1.5 rounded-md bg-teal-100 text-teal-600">
                    <Waves className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-teal-900">Tide Forecast (24h)</h3>
            </div>

            <div className="flex-grow w-full h-48">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis
                            dataKey="time"
                            interval={3}
                            tick={{ fontSize: 10, fill: '#475569' }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <YAxis
                            hide={true}
                            domain={['dataMin - 0.5', 'dataMax + 0.5']}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke="#0d9488"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorValue)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
