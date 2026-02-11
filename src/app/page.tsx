import ClockWidget from '@/components/ClockWidget';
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
                    src="/images/dashboard-bg-collage.jpg"
                    alt="Background Collage"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-[2px]"></div>
            </div>

            <div className="max-w-7xl mx-auto space-y-6">
                <header className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
                    <div>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-cyan-200 drop-shadow-md">
                            Leonardtown Now
                        </h1>
                        <p className="text-slate-300 text-sm font-medium">Your Live Community Dashboard</p>
                    </div>
                    <div className="w-full md:w-auto flex items-center gap-4">
                        <BaseStatusWidget />
                        <ClockWidget />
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
