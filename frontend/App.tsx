import { useState } from "react";
import QuoteEngine from "./components/QuoteEngine";
import TrackingDashboard from "./components/TrackingDashboard";

type Tab = "quote" | "tracking";

export default function App() {
  const [tab, setTab] = useState<Tab>("quote");

  return (
    <div className="min-h-screen bg-[#0d1b2a]">
      {/* Top Nav */}
      <header className="border-b border-[#1a2744] bg-[#0a0f1e]/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">🚂</span>
            <div>
              <span className="text-white font-black text-xl tracking-tight">Freightrail</span>
              <span className="ml-2 text-xs text-green-400 font-medium bg-green-400/10 border border-green-400/20 px-2 py-0.5 rounded-full">
                BETA
              </span>
            </div>
          </div>

          {/* Tabs */}
          <nav className="flex items-center gap-1 bg-[#1a2744] rounded-lg p-1">
            <button
              onClick={() => setTab("quote")}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all cursor-pointer ${
                tab === "quote"
                  ? "bg-green-500 text-[#0d1b2a]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              💰 Get a Quote
            </button>
            <button
              onClick={() => setTab("tracking")}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all cursor-pointer ${
                tab === "tracking"
                  ? "bg-green-500 text-[#0d1b2a]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              📍 Track Shipments
            </button>
          </nav>

          <div className="w-32" /> {/* spacer to keep tabs centered */}
        </div>
      </header>

      {/* Hero banner — quote tab only */}
      {tab === "quote" && (
        <div className="bg-gradient-to-r from-[#0a0f1e] via-[#0d1b2a] to-[#0a1628] border-b border-[#1a2744]">
          <div className="max-w-6xl mx-auto px-6 py-10">
            <div className="flex items-start justify-between flex-wrap gap-6">
              <div>
                <h1 className="text-4xl font-black text-white mb-2 leading-tight">
                  Ship smarter.<br />
                  <span className="text-green-400">Rail beats truck</span> at 700+ miles.
                </h1>
                <p className="text-slate-400 text-lg max-w-lg">
                  On average, Freightrail customers save <span className="text-white font-semibold">25% on freight costs</span> and cut
                  emissions by <span className="text-white font-semibold">75%</span> — without sacrificing transit time.
                </p>
              </div>
              <div className="flex gap-4 flex-wrap">
                {[
                  { value: "25%", label: "avg cost savings" },
                  { value: "75%", label: "less CO₂" },
                  { value: "99.2%", label: "on-time delivery" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-[#1a2744] border border-[#2e4370] rounded-xl px-5 py-3 text-center">
                    <p className="text-2xl font-black text-green-400">{stat.value}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {tab === "quote" && <QuoteEngine />}
        {tab === "tracking" && <TrackingDashboard />}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1a2744] mt-16">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between text-xs text-slate-600">
          <span>© 2026 Freightrail, Inc. · AI-first freight logistics</span>
          <span>Pricing based on industry averages · Demo only</span>
        </div>
      </footer>
    </div>
  );
}
