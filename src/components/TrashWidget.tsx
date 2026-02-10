"use client";

import { Trash2, Recycle, Clock, ExternalLink } from "lucide-react";

export default function TrashWidget() {
    const today = new Date();
    const dayName = today.toLocaleDateString('en-US', { weekday: 'long' });

    // Transfer Station Hours (St. Andrews)
    // Mon-Sat: 8am - 5pm
    const isTransferOpen = () => {
        const day = today.getDay(); // 0 = Sun, 1 = Mon...
        const hour = today.getHours();

        if (day === 0) return false; // Closed Sunday
        return hour >= 8 && hour < 17;
    };

    const transferStatus = isTransferOpen() ? "Open Now" : "Closed";
    const transferColor = isTransferOpen() ? "text-green-600 bg-green-100" : "text-slate-500 bg-slate-100";

    return (
        <div className="h-full bg-slate-50/50 backdrop-blur border border-slate-200 rounded-xl p-4 hover:border-emerald-400/30 transition-all shadow-lg flex flex-col">
            <div className="flex items-center gap-2 mb-4 border-b border-slate-200 pb-2">
                <div className="p-1.5 rounded-md bg-emerald-100 text-emerald-600">
                    <Trash2 className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-700">Trash & Recycling</h3>
            </div>

            <div className="space-y-4">
                {/* Local Pickup */}
                <div className="bg-white/60 p-3 rounded-lg border border-slate-100">
                    <h4 className="text-xs font-bold text-slate-500 uppercase mb-2 flex items-center gap-1">
                        <Recycle className="w-3 h-3" /> Town Pickup (Leonardtown)
                    </h4>
                    <div className="flex justify-between items-center text-sm">
                        <div className="flex flex-col">
                            <span className="font-semibold text-slate-800">Wednesdays</span>
                            <span className="text-[10px] text-slate-500">Trash & Recycling</span>
                        </div>
                        {dayName === 'Tuesday' && (
                            <span className="text-[10px] bg-amber-100 text-amber-700 font-bold px-2 py-1 rounded-full animate-pulse">
                                Set out tonight!
                            </span>
                        )}
                        {dayName === 'Wednesday' && (
                            <span className="text-[10px] bg-green-100 text-green-700 font-bold px-2 py-1 rounded-full">
                                Pickup Day
                            </span>
                        )}
                    </div>
                </div>

                {/* Evergreen Disposal */}
                <div className="bg-white/60 p-3 rounded-lg border border-slate-100">
                    <h4 className="text-xs font-bold text-slate-500 uppercase mb-2 flex items-center gap-1">
                        <Trash2 className="w-3 h-3" /> Evergreen Disposal
                    </h4>
                    <div className="flex justify-between items-center">
                        <a
                            href="https://www.evergreendisposal.com/resources/calendar.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 hover:underline flex items-center gap-1"
                        >
                            View Collection Calendar <ExternalLink className="w-3 h-3" />
                        </a>
                    </div>
                </div>

                {/* Transfer Station */}
                <div className="bg-white/60 p-3 rounded-lg border border-slate-100">
                    <h4 className="text-xs font-bold text-slate-500 uppercase mb-2 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> St. Andrews Convenience Center
                    </h4>
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-slate-700">Status</span>
                        <span className={`text-xs font-bold px-2 py-0.5 rounded ${transferStatus === 'Open Now' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {transferStatus}
                        </span>
                    </div>
                    <div className="text-[10px] text-slate-500 flex flex-col gap-0.5">
                        <div className="flex justify-between">
                            <span>Mon-Sat</span>
                            <span>8:00 AM - 5:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Sunday</span>
                            <span>Closed</span>
                        </div>
                        <a
                            href="https://www.stmaryscountymd.gov/dpw/Hoursofoperation/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-emerald-600 hover:underline mt-1 font-medium flex items-center gap-1"
                        >
                            Verify Hours & Holidays <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
