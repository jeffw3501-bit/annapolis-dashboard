"use client"

import { useEffect, useState } from 'react';

export default function ClockWidget() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-md rounded-lg px-4 py-2 flex items-center gap-3 text-white shadow-md border border-white/10 hover:brightness-110 transition-all cursor-default">
            <h2 className="text-xl font-bold tracking-widest leading-none">
                {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </h2>
            <div className="h-6 w-px bg-white/20"></div>
            <p className="text-xs font-medium opacity-90 leading-none">
                {time.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
            </p>
        </div>
    );
}
