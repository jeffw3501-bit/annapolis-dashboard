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
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-md rounded-xl p-6 flex flex-col items-center justify-center text-white shadow-lg border border-white/10">
            <h2 className="text-4xl font-bold tracking-widest">
                {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </h2>
            <p className="text-lg mt-2 font-light opacity-80">
                {time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
        </div>
    );
}
