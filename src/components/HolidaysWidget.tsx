"use client"

import { useEffect, useState } from 'react';
import Holidays from 'date-holidays';
import { PartyPopper } from 'lucide-react';

export default function HolidaysWidget() {
    const [holidays, setHolidays] = useState<any[]>([]);

    useEffect(() => {
        const hd = new Holidays('US', 'MD');
        const today = new Date();
        const nextWeek = new Date(today);
        nextWeek.setDate(today.getDate() + 7);

        // Get holidays for this year
        // Note: getHolidays returns all for the year, filter them.
        const currentYearHolidays = hd.getHolidays(today.getFullYear());

        // Also next year if we are in late Dec
        const nextYearHolidays = hd.getHolidays(today.getFullYear() + 1);

        const allHolidays = [...currentYearHolidays, ...nextYearHolidays];

        const upcoming = allHolidays.filter(h => {
            const hDate = new Date(h.date);
            // Reset times to compare dates properly
            hDate.setHours(0, 0, 0, 0);
            const tDate = new Date(today);
            tDate.setHours(0, 0, 0, 0);

            return hDate >= tDate && hDate <= nextWeek;
        }).slice(0, 3); // Top 3

        setHolidays(upcoming);
    }, []);

    return (
        <div className="bg-gradient-to-r from-pink-500 to-rose-600 rounded-xl p-4 text-white shadow-lg flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-2">
                <PartyPopper className="w-5 h-5 text-yellow-200" />
                <h3 className="font-bold">Holidays (Next 7 Days)</h3>
            </div>
            <div className="space-y-2">
                {holidays.length === 0 ? (
                    <p className="text-sm opacity-80">No major holidays this week.</p>
                ) : (
                    holidays.map((h, i) => (
                        <div key={i} className="flex justify-between items-center bg-white/10 rounded px-2 py-1">
                            <span className="font-medium text-sm">{h.name}</span>
                            <span className="text-xs opacity-75">
                                {new Date(h.date).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                            </span>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
