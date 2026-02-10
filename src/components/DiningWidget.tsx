"use client"

import { Utensils } from 'lucide-react';

const RESTAURANTS = [
    { name: "The Front Porch", link: "https://www.thefrontporchmd.com/specials" },
    { name: "Olde Town Pub", link: "https://www.facebook.com/oldetownpub/" },
    { name: "Sweetbay Restaurant", link: "https://www.sweetbayrestaurant.com/menus/" },
    { name: "Social Coffeehouse", link: "https://www.socialonfenwick.com/" },
    { name: "Il Piccolo Morso", link: "https://www.ilpiccolomorso.com/" },
];

export default function DiningWidget() {
    return (
        <div className="bg-gradient-to-br from-orange-400 to-amber-600 rounded-xl p-6 text-white shadow-lg h-full overflow-hidden">
            <div className="flex items-center gap-2 mb-4">
                <Utensils className="w-6 h-6" />
                <h3 className="text-xl font-bold">Local Dining</h3>
            </div>
            <p className="text-sm mb-4 opacity-90">Quick links to daily specials & happy hours:</p>
            <div className="grid grid-cols-1 gap-2">
                {RESTAURANTS.map((r, i) => (
                    <a
                        key={i}
                        href={r.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-black/20 hover:bg-black/40 transition-colors px-3 py-2 rounded flex justify-between items-center text-sm font-medium"
                    >
                        {r.name}
                        <span className="opacity-50 text-xs">View →</span>
                    </a>
                ))}
            </div>
        </div>
    );
}
