"use client";

import { Video, ExternalLink } from "lucide-react";

export default function SkycamWidget() {
    // WetMet Frame URL extracted from Fox 5 page
    const streamUrl = "https://api.wetmet.net/widgets/stream/frame.php?uid=7b4f8fdbae7392c31cdf0b72a547b396";

    return (
        <div className="h-full bg-slate-900/90 backdrop-blur border border-slate-700/50 rounded-xl hover:border-blue-500/30 transition-all shadow-lg overflow-hidden flex flex-col group">
            <div className="p-3 pb-2 flex flex-row items-center justify-between space-y-0 text-slate-100">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-md bg-blue-500/20 text-blue-400">
                        <Video className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col">
                        <h3 className="text-sm font-bold text-slate-200">Leonardtown Live</h3>
                        <span className="text-[10px] text-slate-400">Fox 5 Skycam</span>
                    </div>
                </div>
                <a
                    href="https://www.fox5dc.com/skycam-leonardtown-md"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    Fox 5 Page <ExternalLink className="w-3 h-3" />
                </a>
            </div>

            <div className="flex-1 relative bg-black min-h-[200px] md:min-h-[auto] border-y border-slate-800 group-hover:opacity-90 transition-opacity">
                {/* Fallback to a static placeholder with a link since direct stream is hidden/protected */}
                <a
                    href="https://www.fox5dc.com/skycam-leonardtown-md"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 flex items-center justify-center bg-slate-900"
                >
                    <div className="text-center p-4">
                        <Video className="w-12 h-12 text-slate-600 mx-auto mb-2" />
                        <p className="text-sm font-bold text-slate-400">View Live Feed</p>
                        <p className="text-xs text-slate-500 mt-1">on FOX 5 DC</p>
                    </div>
                </a>

                {/* Overlay for branding/credit */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2 pointer-events-none">
                    <div className="flex justify-between items-end">
                        <p className="text-[10px] text-slate-300 font-medium">Live from Washington St.</p>
                    </div>
                </div>
            </div>

            <div className="p-2 bg-slate-800/50 border-t border-slate-700/50 text-slate-400">
                <div className="flex items-center justify-between text-xs">
                    <span className="text-[10px] uppercase font-bold tracking-wider opacity-70">Powered by WetMet</span>
                    <span className="flex items-center gap-1.5">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                        </span>
                        <span className="font-bold text-slate-300">Live</span>
                    </span>
                </div>
            </div>
        </div>
    );
}
