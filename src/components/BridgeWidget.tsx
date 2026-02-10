"use client";

import { Car, ExternalLink, RefreshCw } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function BridgeWidget() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const streamUrl = "https://strmr3.sha.maryland.gov/rtplive/ff001e1901b6005e005dd336c4235c0a/playlist.m3u8";
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        // Basic HLS check - in a real app might need hls.js for non-Safari browsers
        // But many modern browsers (and mobile) support m3u8 natively or via extensions.
        // Given the constraints, we will use a simple video tag which works in Safari/iOS 
        // and fallback to an image refresh for others if needed.
        if (videoRef.current) {
            if (videoRef.current.canPlayType('application/vnd.apple.mpegurl')) {
                videoRef.current.src = streamUrl;
            }
        }
    }, []);

    // Fallback image that refreshes every 2 seconds
    // Initialize with 0 to prevent hydration mismatch (server vs client Date.now())
    const [timestamp, setTimestamp] = useState(0);
    const imageUrl = `https://chart.maryland.gov/thumbnails/ff001e1901b6005e005dd336c4235c0a.jpg`;

    useEffect(() => {
        setTimestamp(Date.now());
        const interval = setInterval(() => setTimestamp(Date.now()), 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-full bg-orange-50/90 backdrop-blur border border-orange-200 rounded-xl hover:border-amber-400/50 transition-all shadow-lg overflow-hidden group flex flex-col">
            <div className="p-3 pb-2 flex flex-row items-center justify-between space-y-0 text-slate-800">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-md bg-amber-100 text-amber-600">
                        <Car className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-amber-900">Bridge Status</h3>
                </div>
                <a
                    href="https://chart.maryland.gov/map/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-amber-600 hover:text-amber-800 flex items-center gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    View Map <ExternalLink className="w-3 h-3" />
                </a>
            </div>
            <div className="flex-1 relative bg-black min-h-[200px] md:min-h-[auto] border-y border-orange-200">
                {/* Try Video first (Safari/iOS), else Overlay Image */}
                <video
                    ref={videoRef}
                    className="w-full h-full object-cover hidden md:block" // Hidden on non-native HLS browsers/mobile to prefer reliable image if auto-play blocked
                    controls={false}
                    autoPlay
                    muted
                    playsInline
                    onError={(e) => (e.currentTarget.style.display = 'none')}
                />

                {/* Robust Fallback: MJPEG-like Image Refresh */}
                <img
                    src={`${imageUrl}?t=${timestamp}`}
                    alt="Bridge Traffic"
                    className="absolute inset-0 w-full h-full object-cover"
                    onError={(e) => (e.currentTarget.style.display = 'none')}
                />

                {/* Use the new standardized loading/overlay style if needed, or keep simple gradient */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2 pointer-events-none">
                    <div className="flex justify-between items-end">
                        <p className="text-[10px] text-slate-300">Live MDOT Feed</p>
                        <RefreshCw className="w-3 h-3 text-slate-500 animate-spin-slow" />
                    </div>
                </div>
            </div>
            <div className="p-2 bg-orange-100/50 border-t border-orange-200 text-amber-900/80">
                <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">Thomas Johnson Bridge</span>
                    <span className="flex items-center gap-1.5">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-600"></span>
                        </span>
                        <span className="font-bold text-green-700">Live</span>
                    </span>
                </div>
            </div>
        </div>
    );
}
