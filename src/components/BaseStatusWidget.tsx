"use client";

import { ShieldCheck, ShieldAlert, ShieldX } from "lucide-react";

export default function BaseStatusWidget() {
    // Placeholder status - normally this would be fetched
    const status = "Open"; // Open, Delayed, Closed
    const message = "Normal Operations";

    const statusConfig = {
        "Open": { color: "bg-green-500", icon: ShieldCheck, text: "text-green-100" },
        "Delayed": { color: "bg-yellow-500", icon: ShieldAlert, text: "text-yellow-100" },
        "Closed": { color: "bg-red-600", icon: ShieldX, text: "text-red-100" }
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig["Open"];
    const Icon = config.icon;

    return (
        <a
            href="https://www.facebook.com/NASPaxRiver/"
            target="_blank"
            rel="noopener noreferrer"
            className={`${config.color} rounded-lg px-4 py-2 flex items-center gap-3 shadow-md hover:brightness-110 transition-all cursor-pointer`}
        >
            <Icon className="w-5 h-5 text-white" />
            <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold text-white/80 tracking-wider">NAS Pax River Ref</span>
                <span className={`text-sm font-bold text-white leading-none`}>{status}: {message}</span>
            </div>
        </a>
    );
}
