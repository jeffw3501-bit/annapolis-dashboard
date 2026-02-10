import { Fuel, ExternalLink, MapPin, Gauge } from "lucide-react";

// Updated with manually researched data from Feb 2026
const STATIONS = [
    {
        name: "Shell / Birdies",
        location: "25335 Point Lookout Rd",
        prices: { regular: "2.86", diesel: "2.90" },
        link: "https://www.gasbuddy.com/station/13261", // Using generic link pattern or specific ID if found
        color: "text-yellow-500",
        bg: "bg-yellow-500/10",
        border: "border-yellow-500/20"
    },
    {
        name: "Dash In",
        location: "26065 Point Lookout Rd",
        prices: { regular: "2.94", diesel: "3.59" },
        link: "https://dashin.com/locations/leonardtown/",
        color: "text-red-500",
        bg: "bg-red-500/10",
        border: "border-red-500/20"
    },
    {
        name: "Wawa (Nearest)",
        location: "California, MD",
        prices: { regular: "Check App", diesel: "Check App" },
        link: "https://www.wawa.com/fresh-food/gas-prices",
        color: "text-blue-400",
        bg: "bg-blue-500/10",
        border: "border-blue-500/20"
    }
];

export default function GasWidget() {
    return (
        <div className="h-full bg-slate-900/50 backdrop-blur border border-slate-700/50 rounded-xl p-4 hover:border-green-500/30 transition-all shadow-lg flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-md bg-green-500/10">
                        <Fuel className="w-4 h-4 text-green-500" />
                    </div>
                    <h3 className="text-sm font-medium text-slate-200">Fuel Prices</h3>
                </div>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Today</span>
            </div>

            <div className="flex-1 flex flex-col gap-2">
                {STATIONS.map((station) => (
                    <a
                        key={station.name}
                        href={station.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex flex-col p-2.5 rounded-lg border ${station.border} ${station.bg} hover:brightness-110 transition-all group`}
                    >
                        <div className="flex justify-between items-start mb-1">
                            <span className={`text-sm font-bold ${station.color}`}>{station.name}</span>
                            <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-slate-200" />
                        </div>

                        <div className="flex items-center gap-1 mb-2">
                            <MapPin className="w-2.5 h-2.5 text-slate-400" />
                            <span className="text-[10px] text-slate-400 truncate">{station.location}</span>
                        </div>

                        <div className="flex justify-between items-center bg-black/20 rounded px-2 py-1">
                            <div className="flex flex-col">
                                <span className="text-[10px] text-slate-500 font-semibold uppercase">Regular</span>
                                <span className="text-xs font-mono text-slate-200">${station.prices.regular}</span>
                            </div>
                            <div className="h-6 w-px bg-white/10 mx-2"></div>
                            <div className="flex flex-col items-end">
                                <span className="text-[10px] text-slate-500 font-semibold uppercase">Diesel</span>
                                <span className="text-xs font-mono text-slate-200">${station.prices.diesel}</span>
                            </div>
                        </div>
                    </a>
                ))}
            </div>

            <div className="mt-3 pt-3 border-t border-slate-700/50 text-center">
                <p className="text-[10px] text-slate-500">
                    Prices subject to change.
                </p>
            </div>
        </div>
    );
}
