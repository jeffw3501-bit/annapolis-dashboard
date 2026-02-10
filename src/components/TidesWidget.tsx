"use client"

import { useEffect, useState } from 'react';
import { Waves, ArrowDown, ArrowUp } from 'lucide-react';
import axios from 'axios';

interface TidePrediction {
    t: string; // Time 2024-05-23 13:00
    v: string; // Value
    type: string; // 'H' or 'L' (Available in some endpoints, but basic predictions might just be values)
}

// The basic predictions endpoint returns just values? No, it returns type usually if asking for High/Low, 
// but we just asked for 'product=predictions'. If we want High/Low we should ask for 'predictions' with 'interval=h' 
// actually 'interval=h' gives hourly. For High/Low we need 'product=predictions&interval=hilo'.
// Let's assume the API route I wrote earlier returns generic data, checking it... 
// "interval=h" - so it returns hourly predictions. I'll stick to that and show the next few hours trend or find peaks.
// Or I can update the API to fetch logic H/L if I want. 
// For now, I'll display the water level trend for the next few hours.

export default function TidesWidget() {
    const [predictions, setPredictions] = useState<TidePrediction[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTides = async () => {
            try {
                const res = await axios.get('/api/tides');
                // Filter for current time forward
                const now = new Date();
                const future = res.data.predictions.filter((p: any) => new Date(p.t) > now).slice(0, 5);
                setPredictions(future);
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

    if (loading) return <div className="animate-pulse bg-white/5 rounded-xl h-48 w-full"></div>;

    return (
        <div className="bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <Waves className="w-24 h-24" />
            </div>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Waves className="w-5 h-5" /> Tides (Solomons)
            </h3>

            <div className="space-y-3">
                {predictions.map((p, i) => (
                    <div key={i} className="flex justify-between items-center bg-white/10 rounded-lg p-2">
                        <span className="font-mono text-sm">
                            {new Date(p.t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        <span className="font-bold flex items-center gap-1">
                            {p.v} ft
                            {i > 0 && Number(p.v) > Number(predictions[i - 1].v) ? (
                                <ArrowUp className="w-3 h-3 text-green-200" />
                            ) : (
                                <ArrowDown className="w-3 h-3 text-red-200" />
                            )}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
