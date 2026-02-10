"use client";

import { Shield, ExternalLink, Video } from "lucide-react";
import { useState, useEffect } from "react";

const CAMERAS = [
    {
        name: "Rt 235 @ Chancellors Run (N)",
        // 4c00dc0e008b00070053fa36c4235c0a
        imgId: "4c00dc0e008b00070053fa36c4235c0a"
    },
    {
        name: "Rt 5 @ Great Mills (W)",
        // 2c00d6f6008900070053fa36c4235c0a
        imgId: "2c00d6f6008900070053fa36c4235c0a"
    },
    {
        name: "Rt 235 @ St Andrews (S)",
        // fdffe2b9008b00070053fa36c4235c0a
        imgId: "fdffe2b9008b00070053fa36c4235c0a"
    },
];

export default function PaxGateWidget() {
    const [activeCam, setActiveCam] = useState(CAMERAS[0]);
    const [timestamp, setTimestamp] = useState(0);

    // Refresh image every 2 seconds to create a "live" feel
    useEffect(() => {
        setTimestamp(Date.now());
        const interval = setInterval(() => setTimestamp(Date.now()), 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-full bg-orange-50/90 backdrop-blur border border-orange-200 rounded-xl hover:border-amber-400/50 transition-all shadow-lg overflow-hidden flex flex-col">
            <div className="p-3 pb-2 flex flex-row items-center justify-between space-y-0 text-slate-800">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-md bg-amber-100 text-amber-600">
                        <Shield className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-amber-900">Base Traffic</h3>
                </div>
                <a
                    href="https://www.facebook.com/NASPaxRiver/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-amber-700 hover:text-amber-800 flex items-center gap-1 bg-amber-100 px-2 py-1 rounded-full border border-amber-200 hover:bg-amber-200 transition-colors"
                >
                    Check Status <ExternalLink className="w-3 h-3" />
                </a>
            </div>

            {/* Camera View */}
            <div className="relative aspect-video w-full bg-black shrink-0 border-y border-orange-200">
                <img
                    src={`https://chart.maryland.gov/thumbnails/${activeCam.imgId}.jpg?t=${timestamp}`}
                    alt={activeCam.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                <div className="absolute bottom-2 left-2 right-2 flex justify-between items-end">
                    <span className="text-xs font-medium text-white drop-shadow-md">{activeCam.name}</span>
                </div>
            </div>

            {/* Camera Selector */}
            <div className="p-2 bg-orange-100/50 flex-1 flex flex-col">
                <div className="grid grid-cols-1 gap-1">
                    {CAMERAS.map((cam) => (
                        <button
                            key={cam.imgId}
                            onClick={() => setActiveCam(cam)}
                            className={`text-[10px] text-left px-2 py-1.5 rounded flex items-center gap-2 transition-colors ${activeCam.imgId === cam.imgId
                                ? "bg-white text-amber-700 font-bold shadow-sm border border-orange-200"
                                : "text-slate-600 hover:bg-orange-200/50 hover:text-slate-800"
                                }`}
                        >
                            <Video className={`w-3 h-3 ${activeCam.imgId === cam.imgId ? "text-amber-500" : "text-slate-400"}`} />
                            {cam.name}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
