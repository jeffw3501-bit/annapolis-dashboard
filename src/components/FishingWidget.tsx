import { Anchor, Calendar, Info, Fish } from "lucide-react";

export default function FishingWidget() {
    const currentMonth = new Date().toLocaleString('default', { month: 'long' });

    // Static data based on 2025 Regulations
    const seasons = [
        { name: "Striped Bass (Rockfish)", status: "Closed", detail: "Catch & Release Only", color: "text-red-400" },
        { name: "Yellow Perch", status: "Open", detail: "Limit: 5/day", color: "text-green-400" },
        { name: "Blue/Channel Catfish", status: "Open", detail: "No Limit - Harvesting Encouraged", color: "text-green-400" },
        { name: "Tautog", status: "Open", detail: "Limit: 4/day (until May 15)", color: "text-green-400" },
    ];

    const bitingReport = [
        "Yellow Perch staging in tidal rivers (deep holes).",
        "Blue Catfish highly active in deep channels.",
        "Tautog active on offshore wrecks/reefs.",
        "Chain Pickerel in brackish creeks."
    ];

    return (
        <div className="h-full bg-emerald-50/90 backdrop-blur border border-emerald-200 rounded-xl p-4 hover:border-teal-400/50 transition-all shadow-lg flex flex-col md:flex-row gap-6 overflow-y-auto md:overflow-hidden">

            {/* Left Column: Seasons & Regs */}
            <div className="flex-1">
                <div className="flex items-center gap-2 mb-4">
                    <div className="p-1.5 rounded-md bg-teal-100 text-teal-700">
                        <Anchor className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-teal-900">Fishing Report: {currentMonth}</h3>
                </div>

                <div className="space-y-3">
                    <div className="bg-white/60 rounded-lg p-3 border border-emerald-100 shadow-sm">
                        <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-teal-700 uppercase tracking-wider">
                            <Calendar className="w-3 h-3" />
                            <span>Season Status</span>
                        </div>
                        <ul className="space-y-2">
                            {seasons.map((s, idx) => (
                                <li key={idx} className="flex justify-between items-center text-xs">
                                    <span className="text-slate-800 font-medium">{s.name}</span>
                                    <div className="text-right">
                                        <span className={`block ${s.status === 'Open' ? 'text-emerald-600' : 'text-rose-600'} font-bold`}>{s.status}</span>
                                        <span className="text-[10px] text-slate-500">{s.detail}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Right Column: What's Biting */}
            <div className="flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                    <Fish className="w-4 h-4 text-teal-600" />
                    <h4 className="text-xs font-bold text-teal-800 uppercase tracking-widest">What's Biting</h4>
                </div>

                <div className="flex-1 bg-white/60 rounded-lg p-3 border border-emerald-100 shadow-sm">
                    <ul className="space-y-2">
                        {bitingReport.map((report, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                                <span className="mt-1 w-1 h-1 rounded-full bg-teal-500 shrink-0"></span>
                                {report}
                            </li>
                        ))}
                    </ul>

                    <div className="mt-4 pt-3 border-t border-emerald-200">
                        <p className="text-[10px] text-slate-500 mb-1 flex items-start gap-1">
                            <Info className="w-3 h-3 shrink-0 mt-0.5 text-teal-500" />
                            Striped Bass targeting is prohibited in specific spawning rivers starting March 1st.
                        </p>
                        <a
                            href="https://dnr.maryland.gov/fisheries/pages/fishingreport/index.aspx"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] text-teal-600 hover:text-teal-800 underline block mt-2 font-medium"
                        >
                            Read full MD DNR Report
                        </a>
                    </div>
                </div>
            </div>

        </div>
    );
}
