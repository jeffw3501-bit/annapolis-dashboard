"use client";

import { Utensils, Calendar, MapPin, ExternalLink } from "lucide-react";

type Special = {
    venue: string;
    deal: string;
    time?: string;
    link?: string;
};

const SCHEDULE: Record<string, Special[]> = {
    "Sunday": [
        { venue: "Olde Town Pub", deal: "$5 Off Buckets", time: "12 PM - Close", link: "https://oldetownpub.com/specials" },
        { venue: "Sweetbay", deal: "Sunday Brunch", time: "11:30 AM - 2:45 PM", link: "https://sweetbayrestaurant.com" },
    ],
    "Monday": [
        { venue: "Olde Town Pub", deal: "Wing Night ($0.75 Wings)", time: "4 PM - 9 PM", link: "https://oldetownpub.com/specials" },
        { venue: "Social Coffeehouse", deal: "Cocktail Bar Open", time: "4 PM - Late", link: "https://socialonfenwick.com" },
        { venue: "The Front Porch", deal: "Happy Hour", time: "2 PM - 6 PM", link: "https://thefrontporchmd.com" },
    ],
    "Tuesday": [
        { venue: "The Front Porch", deal: "Taco Tuesday", time: "All Day", link: "https://thefrontporchmd.com" },
        { venue: "Olde Town Pub", deal: "Pizza & Pitcher ($15)", time: "3 PM - Close", link: "https://oldetownpub.com/specials" },
        { venue: "Social Coffeehouse", deal: "Cocktail Bar Open", time: "4 PM - Late", link: "https://socialonfenwick.com" },
    ],
    "Wednesday": [
        { venue: "The Front Porch", deal: "Burger Night (Wagyu Grind)", time: "3 PM - Close", link: "https://thefrontporchmd.com" },
        { venue: "Olde Town Pub", deal: "Wine Down ($4 Glass)", time: "3 PM - Close", link: "https://oldetownpub.com/specials" },
    ],
    "Thursday": [
        { venue: "Olde Town Pub", deal: "Pint Night ($3 Pints)", time: "3 PM - 7 PM", link: "https://oldetownpub.com/specials" },
        { venue: "The Reluctant Navigator", deal: "Shrimp & Wing Buffet", time: "Dinner", link: "http://www.reluctantnavigator.com/" },
    ],
    "Friday": [
        { venue: "The Front Porch", deal: "Happy Hour", time: "2 PM - 6 PM", link: "https://thefrontporchmd.com" },
        { venue: "Social Coffeehouse", deal: "Cocktail Bar Starts Early", time: "3 PM - Late", link: "https://socialonfenwick.com" },
    ],
    "Saturday": [
        { venue: "Social Coffeehouse", deal: "Cocktail Bar Open", time: "3 PM - Late", link: "https://socialonfenwick.com" },
        { venue: "Botanic Cafe", deal: "Homemade Empanadas", time: "Until Sold Out", link: "https://www.facebook.com/Botanic.Cafe.MD/" },
    ]
};

export default function DiningSpecialsWidget() {
    const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
    const todaysSpecials = SCHEDULE[today] || [];

    return (
        <div className="h-full bg-yellow-50/90 backdrop-blur border border-yellow-200 rounded-xl p-4 hover:border-amber-400/50 transition-all shadow-lg flex flex-col">
            <div className="flex items-center justify-between mb-4 border-b border-yellow-200/50 pb-2">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-md bg-amber-100 text-amber-600">
                        <Utensils className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-medium text-amber-900">{today}'s Specials</h3>
                </div>
                <Calendar className="w-4 h-4 text-amber-400" />
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                {todaysSpecials.length > 0 ? (
                    todaysSpecials.map((special, idx) => (
                        <a
                            key={idx}
                            href={special.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block p-2.5 rounded-lg bg-white/80 hover:bg-white transition-colors border border-yellow-100 hover:border-amber-300 group shadow-sm"
                        >
                            <div className="flex justify-between items-start">
                                <span className="text-xs font-bold text-slate-800 group-hover:text-amber-700 transition-colors">
                                    {special.venue}
                                </span>
                                <ExternalLink className="w-3 h-3 text-amber-400 group-hover:text-amber-600" />
                            </div>
                            <div className="mt-1">
                                <p className="text-sm text-amber-800 font-medium">{special.deal}</p>
                                {special.time && (
                                    <p className="text-[10px] text-slate-500 mt-1 flex items-center gap-1">
                                        <span className="w-1 h-1 rounded-full bg-amber-400"></span>
                                        {special.time}
                                    </p>
                                )}
                            </div>
                        </a>
                    ))
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center p-4 text-amber-800/60">
                        <Utensils className="w-8 h-8 mb-2 opacity-30" />
                        <p className="text-xs">No specific specials listed for today.</p>
                    </div>
                )}
            </div>

            <div className="mt-3 pt-3 border-t border-yellow-200 text-center">
                <p className="text-[10px] text-slate-500 italic">
                    Subject to change. Click to verify.
                </p>
            </div>
        </div>
    );
}
