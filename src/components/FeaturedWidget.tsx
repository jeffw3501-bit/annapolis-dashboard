"use client";

import { Megaphone, ExternalLink, Star } from "lucide-react";

export default function FeaturedWidget() {
    return (
        <div className="h-full bg-gradient-to-br from-amber-50 to-orange-50 backdrop-blur border border-amber-200 rounded-xl p-4 hover:border-orange-400/50 transition-all shadow-lg flex flex-col relative overflow-hidden group">
            {/* "Sponsored" Label */}
            <div className="absolute top-0 right-0 bg-amber-200 text-amber-800 text-[9px] font-bold px-2 py-0.5 rounded-bl-lg uppercase tracking-wider z-10">
                Spotlight
            </div>

            <div className="flex items-center gap-2 mb-3">
                <div className="p-1.5 rounded-md bg-orange-100 text-orange-600">
                    <Megaphone className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-amber-900">Community Board</h3>
            </div>

            <div className="flex-1 flex flex-col justify-center items-center text-center space-y-3 p-2 bg-white/60 rounded-lg border border-amber-100 relative">

                {/* Placeholder Ad Content */}
                <div className="relative z-10">
                    <Star className="w-8 h-8 text-orange-400 mx-auto mb-2 opacity-80" />
                    <h4 className="text-base font-bold text-slate-800 leading-tight">
                        Your Business Here
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 px-2">
                        Reach 10,000+ Leonardtown locals daily.
                    </p>
                </div>

                {/* Decorative background elements */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-300 via-transparent to-transparent"></div>
            </div>

            <div className="mt-3">
                <a
                    href="mailto:advertise@leonardtown.live"
                    className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-orange-400 to-amber-500 hover:from-orange-500 hover:to-amber-600 text-white text-xs font-bold py-2 rounded-lg shadow-md transition-all transform group-hover:scale-[1.02]"
                >
                    Advertise With Us <ExternalLink className="w-3 h-3" />
                </a>
            </div>
        </div>
    );
}
