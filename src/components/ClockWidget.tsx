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
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-md rounded-lg px-3 py-2 md:px-4 flex items-center justify-center text-white shadow-md border border-white/10 hover:brightness-110 transition-all cursor-default whitespace-nowrap">
            <h2 className="text-sm md:text-lg font-bold tracking-wide leading-none">
                {time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
            </h2>
        </div>
    );
}
