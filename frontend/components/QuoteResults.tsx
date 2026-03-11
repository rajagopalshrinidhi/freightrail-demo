import type { QuoteResult } from "../types";

interface Props {
  quote: QuoteResult;
  origin: string;
  destination: string;
  cargoType: string;
  weight: number;
  frequency: string;
  loadDate: string;
  recommendation: string;
  loadingAI: boolean;
}

function StatCard({
  label,
  value,
  sub,
  winner,
}: {
  label: string;
  value: string;
  sub?: string;
  winner?: boolean;
}) {
  return (
    <div className={`rounded-xl p-4 ${winner ? "bg-green-500/10 border border-green-500/40" : "bg-[#0d1b2a] border border-[#2e4370]"}`}>
      <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">{label}</p>
      <p className={`text-2xl font-bold ${winner ? "text-green-400" : "text-white"}`}>{value}</p>
      {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
    </div>
  );
}

export default function QuoteResults({
  quote, origin, destination, cargoType, weight, frequency,
  loadDate, recommendation, loadingAI,
}: Props) {
  const frequencyMultiplier = frequency === "weekly" ? 52 : frequency === "monthly" ? 12 : 1;
  const frequencyLabel = frequency === "weekly" ? "/yr (weekly)" : frequency === "monthly" ? "/yr (monthly)" : "";
  const annualSavings = quote.costSavings * frequencyMultiplier;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Route header */}
      <div className="flex items-center gap-3 text-slate-400 text-sm">
        <span className="text-white font-medium">{origin}</span>
        <span className="text-green-400">→</span>
        <span className="text-white font-medium">{destination}</span>
        <span className="text-slate-600">·</span>
        <span>{quote.miles.toLocaleString()} rail miles</span>
        <span className="text-slate-600">·</span>
        <span>{weight} tons · {cargoType}</span>
        <span className="text-slate-600">·</span>
        <span>Loading {new Date(loadDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
      </div>

      {/* Side-by-side comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Rail Card — winner */}
        <div className="bg-[#1a2744] rounded-2xl p-6 border-2 border-green-500 relative overflow-hidden">
          <div className="absolute top-4 right-4 bg-green-500 text-[#0d1b2a] text-xs font-bold px-2.5 py-1 rounded-full">
            ✓ RECOMMENDED
          </div>
          <div className="flex items-center gap-3 mb-5">
            <span className="text-3xl">🚂</span>
            <div>
              <h3 className="text-lg font-bold text-white">Rail</h3>
              <p className="text-xs text-slate-400">via Freightrail Network</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <StatCard label="Cost" value={`$${quote.railCost.toLocaleString()}`} winner />
            <StatCard label="Transit" value={`${quote.railDays}d`} sub={`Arrives ${quote.railEta}`} winner />
            <StatCard label="CO₂" value={`${quote.railCO2} kg`} winner />
          </div>
          <p className="text-xs text-slate-400 mt-3">+ $200 drayage (first/last mile) included</p>
        </div>

        {/* Truck Card */}
        <div className="bg-[#1a2744] rounded-2xl p-6 border border-[#2e4370]">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-3xl">🚛</span>
            <div>
              <h3 className="text-lg font-bold text-white">Truck</h3>
              <p className="text-xs text-slate-400">Traditional freight</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <StatCard label="Cost" value={`$${quote.truckCost.toLocaleString()}`} />
            <StatCard label="Transit" value={`${quote.truckDays}d`} sub={`Arrives ${quote.truckEta}`} />
            <StatCard label="CO₂" value={`${quote.truckCO2} kg`} />
          </div>
          <p className="text-xs text-slate-400 mt-3">Based on $0.15/ton-mile industry average</p>
        </div>
      </div>

      {/* Savings Banner */}
      <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-5 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center">
          <p className="text-3xl font-black text-green-400">${quote.costSavings.toLocaleString()}</p>
          <p className="text-xs text-slate-400 mt-1">saved this shipment</p>
        </div>
        <div className="text-center">
          <p className="text-3xl font-black text-green-400">{quote.costSavingsPct}%</p>
          <p className="text-xs text-slate-400 mt-1">cost reduction</p>
        </div>
        <div className="text-center">
          <p className="text-3xl font-black text-green-400">{quote.co2SavingsPct}%</p>
          <p className="text-xs text-slate-400 mt-1">less CO₂ emissions</p>
        </div>
        {frequency !== "one-time" && (
          <div className="text-center">
            <p className="text-3xl font-black text-green-400">${annualSavings.toLocaleString()}</p>
            <p className="text-xs text-slate-400 mt-1">annual savings{frequencyLabel}</p>
          </div>
        )}
        {frequency === "one-time" && (
          <div className="text-center">
            <p className="text-3xl font-black text-green-400">{quote.co2Savings.toLocaleString()} kg</p>
            <p className="text-xs text-slate-400 mt-1">CO₂ avoided</p>
          </div>
        )}
      </div>

      {/* AI Recommendation */}
      <div className="bg-[#1a2744] border border-[#2e4370] rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">🤖</span>
          <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">AI Recommendation</h3>
          {loadingAI && (
            <span className="ml-2 flex items-center gap-1.5 text-xs text-green-400">
              <span className="inline-block w-3 h-3 rounded-full border-2 border-green-400 border-t-transparent animate-spin"></span>
              Analyzing...
            </span>
          )}
        </div>
        {recommendation ? (
          <p className="text-slate-200 leading-relaxed text-sm">{recommendation}</p>
        ) : !loadingAI ? (
          <p className="text-slate-500 text-sm italic">Add a Claude API key to get an AI-powered recommendation.</p>
        ) : null}
      </div>
    </div>
  );
}
