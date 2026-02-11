"use client";

import { useEffect, useState } from 'react';

export default function HeaderDate() {
    const [date, setDate] = useState<Date | null>(null);

    useEffect(() => {
        setDate(new Date());
        const timer = setInterval(() => {
            setDate(new Date());
        }, 60000); // Update every minute is enough for date

        return () => clearInterval(timer);
    }, []);

    if (!date) return null; // Avoid hydration mismatch

    return (
        <p className="text-slate-300 text-xs md:text-sm font-medium mt-1 uppercase tracking-widest opacity-80">
            {date.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
        </p>
    );
}
