import HeaderDate from '@/components/HeaderDate';
import WeatherWidget from '@/components/WeatherWidget';
import InteractiveTidesWidget from '@/components/InteractiveTidesWidget';
import FishingWidget from '@/components/FishingWidget';
import EventsWidget from '@/components/EventsWidget';
import HolidaysWidget from '@/components/HolidaysWidget';
import DiningWidget from '@/components/DiningWidget';
import MilliesRunWidget from '@/components/MilliesRunWidget';
import BridgeWidget from '@/components/BridgeWidget';
import PaxGateWidget from '@/components/PaxGateWidget';
import GasWidget from '@/components/GasWidget';
import DiningSpecialsWidget from '@/components/DiningSpecialsWidget';
import FeaturedWidget from '@/components/FeaturedWidget';
import BaseStatusWidget from '@/components/BaseStatusWidget';
import TrashWidget from '@/components/TrashWidget';
import SkycamWidget from '@/components/SkycamWidget';

export default function Home() {
    return (
        <main className="min-h-screen text-slate-100 p-4 md:p-8 font-sans selection:bg-blue-500/30 relative">
            {/* Custom Background with Overlay */}
            <div className="fixed inset-0 z-[-1]">
                <img
                    src="/background.jpg"
                    alt="Background"
                    className="w-full h-full object-cover"
                />
                {/* No overlay as requested */}
            </div>

            <div className="max-w-7xl mx-auto space-y-6">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                    <div className="bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl w-full md:w-auto">
                        <h1 className="text-3xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-cyan-200 to-white drop-shadow-sm tracking-tight leading-tight">
                            Leonardtown Now
                        </h1>
                        <p className="text-slate-200 text-sm md:text-lg font-medium mt-1 tracking-wide opacity-90">Your Live Community Dashboard</p>
                        <HeaderDate />
                    </div>
                    <div className="w-full md:w-auto flex flex-col-reverse md:flex-row items-center gap-3 bg-slate-900/40 backdrop-blur-sm p-3 rounded-xl border border-white/5">
                        <BaseStatusWidget />
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-min">

                    {/* Row 1: Weather/Millie (1), Pax (1), Bridge (1), Fuel (1) */}
                    <div className="md:col-span-1 space-y-4">
                        <WeatherWidget />
                        <MilliesRunWidget />
                    </div>
                    <div className="md:col-span-1">
                        <PaxGateWidget />
                    </div>
                    <div className="md:col-span-1">
                        <BridgeWidget />
                    </div>
                    <div className="md:col-span-1">
                        <GasWidget />
                    </div>

                    {/* Row 2: Events (2), Dining (1), Trash (1) */}
                    <div className="md:col-span-2 min-h-[300px]">
                        <EventsWidget />
                    </div>
                    <div className="md:col-span-1">
                        <DiningSpecialsWidget />
                    </div>
                    <div className="md:col-span-1">
                        <TrashWidget />
                    </div>

                    {/* Row 3: Marine (Fishing & Tides) + Featured + Skycam */}
                    <div className="md:col-span-2 lg:col-span-1 min-h-[300px]">
                        <InteractiveTidesWidget />
                    </div>
                    <div className="md:col-span-2 lg:col-span-1 min-h-[300px]">
                        <FeaturedWidget />
                    </div>
                    <div className="md:col-span-2 lg:col-span-2 min-h-[300px]">
                        <FishingWidget />
                    </div>

                    {/* Row 4: Skycam (Full Width on mobile, 2 cols on large) */}
                    <div className="md:col-span-2 lg:col-span-2 min-h-[300px]">
                        <SkycamWidget />
                    </div>

                </div>

                <footer className="text-center text-xs text-slate-400 font-medium mt-12 pb-4">
                    Data sources: NWS, NOAA, MD DNR, Visit St. Mary's | Built for Leonardtown, MD | <a href="mailto:jakebotclaw@gmail.com" className="hover:text-slate-200 underline">Contact Us</a>
                </footer>
            </div>
        </main>
    );
}
