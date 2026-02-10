"use client"

import { useEffect, useState } from 'react';
import { CalendarDays, MapPin, ExternalLink } from 'lucide-react';
import axios from 'axios';

interface Event {
    title: string;
    date: string;
    location: string;
    link: string;
    source?: string;
}

export default function EventsWidget() {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const res = await axios.get('/api/events');
                setEvents(res.data.events || []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    if (loading) return <div className="animate-pulse bg-white/5 rounded-xl h-48 w-full"></div>;

    return (
        <div className="bg-yellow-50/90 backdrop-blur rounded-xl p-4 text-slate-800 border border-yellow-200 shadow-lg h-full overflow-hidden flex flex-col">
            <div className="flex items-center justify-between mb-4 border-b border-yellow-200 pb-2">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-md bg-amber-100 text-amber-600">
                        <CalendarDays className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-amber-900">Local Events</h3>
                </div>
                <span className="text-[10px] text-amber-700/60 uppercase tracking-wider">Upcoming</span>
            </div>

            <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar flex-grow">
                {events.length === 0 ? (
                    <p className="opacity-60 text-center text-xs text-amber-800">No upcoming events found.</p>
                ) : (
                    events.slice(0, 5).map((evt, i) => (
                        <a
                            key={i}
                            href={evt.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block bg-white/60 hover:bg-white transition-colors p-3 rounded-lg group border border-yellow-100 hover:border-amber-200 shadow-sm"
                        >
                            <h4 className="font-semibold text-sm text-slate-900 group-hover:text-amber-700 line-clamp-1">{evt.title}</h4>
                            <div className="flex justify-between items-center text-[10px] opacity-80 mt-1.5 text-slate-600">
                                <div className="flex flex-col gap-0.5">
                                    <span>{evt.date}</span>
                                    <span className="flex items-center gap-1"><MapPin className="w-2.5 h-2.5 text-amber-500" /> {evt.location}</span>
                                </div>
                                {evt.source && (
                                    <span className="bg-amber-100 px-1.5 py-0.5 rounded text-[9px] text-amber-800 border border-amber-200">
                                        Via {evt.source}
                                    </span>
                                )}
                            </div>
                        </a>
                    ))
                )}
            </div>

            <div className="mt-3 pt-3 border-t border-yellow-200 text-center">
                <a
                    href="https://thebaynet.com/events-calendar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-amber-600 hover:text-amber-800 hover:underline flex items-center justify-center gap-1 font-medium"
                >
                    Click here for more events <ExternalLink className="w-3 h-3" />
                </a>
            </div>
        </div>
    );
}
