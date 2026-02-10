"use client";

import { Utensils, Calendar, ExternalLink, ChevronRight } from "lucide-react";

type Special = {
    venue: string;
    deal: string;
    time?: string;
    link?: string;
};

// Verified Recurring Specials
const SCHEDULE: Record<string, Special[]> = {
    "Sunday": [
        { venue: "Olde Town Pub", deal: "$5 Off Buckets", time: "12 PM - Close", link: "https://oldetownpub.com/daily-specials/" },
        { venue: "Sweetbay", deal: "Sunday Brunch", time: "11:30 AM - 2:45 PM", link: "https://sweetbayrestaurant.com" },
    ],
    "Monday": [
        { venue: "Olde Town Pub", deal: "Wing Night ($0.75 Wings)", time: "4 PM - 9 PM", link: "https://oldetownpub.com/daily-specials/" },
        { venue: "The Front Porch", deal: "Happy Hour", time: "2 PM - 6 PM", link: "https://www.thefrontporchmd.com/weekly-events.html" },
    ],
    "Tuesday": [
        { venue: "The Front Porch", deal: "Taco Tuesday", time: "All Day", link: "https://www.thefrontporchmd.com/weekly-events.html" },
        { venue: "Olde Town Pub", deal: "Pizza & Pitcher ($15)", time: "3 PM - Close", link: "https://oldetownpub.com/daily-specials/" },
    ],
    "Wednesday": [
        { venue: "The Front Porch", deal: "Burger Night (Wagyu Grind)", time: "3 PM - Close", link: "https://www.thefrontporchmd.com/weekly-events.html" },
        { venue: "Olde Town Pub", deal: "Wine Down ($4 Glass)", time: "3 PM - Close", link: "https://oldetownpub.com/daily-specials/" },
    ],
    "Thursday": [
        { venue: "Olde Town Pub", deal: "Pint Night ($3 Pints)", time: "3 PM - 7 PM", link: "https://oldetownpub.com/daily-specials/" },
        { venue: "The Reluctant Navigator", deal: "Shrimp & Wing Buffet", time: "Dinner", link: "http://www.reluctantnavigator.com/" },
    ],
    "Friday": [
        { venue: "The Front Porch", deal: "Happy Hour", time: "2 PM - 6 PM", link: "https://www.thefrontporchmd.com/weekly-events.html" },
    ],
    "Saturday": [
        { venue: "Botanic Cafe", deal: "Homemade Empanadas", time: "Until Sold Out", link: "https://www.facebook.com/Botanic.Cafe.MD/" },
    ]
};

// Directory for checking daily updates
const DINING_LINKS = [
    { name: "Rucci’s Italian", link: "https://www.ruccisitaliankitchen.com/" },
    { name: "Salt Waterfront", link: "https://saltwaterfrontkitchenmd.com/" },
    { name: "Pier 450", link: "https://pier450.com/pov-restaurant/" },
    { name: "Mac’s Tap & Table", link: "https://www.macstapandtable.com/" },
    { name: "Smash House MD", link: "https://www.facebook.com/smashhousemd/" },
    { name: "T&J’s Cove", link: "https://www.tandjscove.com/" },
    { name: "The Slice House", link: "https://www.theslicehouse.com/" },
    { name: "Helen’s Cafe", link: "https://www.facebook.com/p/Helens-Cafe-Catering-100063791120258/" },
    { name: "Brüdergarten", link: "https://www.brudergarten.com/new-events" },
    { name: "Port of Leonardtown Winery", link: "https://www.polwinery.com/Visit-Us/Events" },
];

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
                    <h3 className="text-sm font-bold text-amber-900">{today}'s Specials</h3>
                </div>
                <Calendar className="w-4 h-4 text-amber-400" />
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                {/* Verified Specials */}
                {todaysSpecials.length > 0 && (
                    <div className="space-y-2 mb-4">
                        {todaysSpecials.map((special, idx) => (
                            <a key={idx} href={special.link} target="_blank" rel="noopener noreferrer" className="block p-2.5 rounded-lg bg-white/80 hover:bg-white transition-colors border border-yellow-100 hover:border-amber-300 group shadow-sm">
                                <div className="flex justify-between items-start">
                                    <span className="text-xs font-bold text-slate-800 group-hover:text-amber-700 transition-colors">
                                        {special.venue}
                                    </span>
                                    <ExternalLink className="w-3 h-3 text-amber-400 group-hover:text-amber-600" />
                                </div>
                                <div className="mt-1">
                                    <p className="text-sm text-amber-800 font-medium leading-tight">{special.deal}</p>
                                    {special.time && (
                                        <p className="text-[10px] text-slate-500 mt-1 flex items-center gap-1">
                                            <span className="w-1 h-1 rounded-full bg-amber-400"></span>
                                            {special.time}
                                        </p>
                                    )}
                                </div>
                            </a>
                        ))}
                    </div>
                )}

                {/* Quick Links Directory */}
                <div className="pt-2 border-t border-yellow-200/50">
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Check Daily Updates</h4>
                    <div className="grid grid-cols-2 gap-2">
                        {DINING_LINKS.map((place) => (
                            <a key={place.name} href={place.link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-2 rounded bg-amber-100/50 hover:bg-amber-100 transition-colors text-xs font-medium text-amber-900 group">
                                <span className="truncate">{place.name}</span>
                                <ChevronRight className="w-3 h-3 text-amber-400 group-hover:text-amber-600" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-3 pt-2 text-center">
                <p className="text-[10px] text-slate-400 italic">
                    Offers subject to change by venue.
                </p>
            </div>
        </div>
    );
}
