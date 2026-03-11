import React, { useState, useEffect } from "react";
import { fetchCities, fetchCargoTypes, fetchQuote, getQuoteRecommendation } from "../services/claude";
import type { QuoteResult } from "../types";
import QuoteResults from "./QuoteResults";

export default function QuoteEngine() {
  const [cities, setCities] = useState<string[]>([]);
  const [cargoTypes, setCargoTypes] = useState<string[]>([]);
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [cargoType, setCargoType] = useState("");
  const [weight, setWeight] = useState(10);
  const [frequency, setFrequency] = useState("one-time");
  const [loadDate, setLoadDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3); // default: 3 days out
    return d.toISOString().split("T")[0];
  });
  const [quote, setQuote] = useState<QuoteResult | null>(null);
  const [recommendation, setRecommendation] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);
  const [loadingQuote, setLoadingQuote] = useState(false);
  const [loadingInit, setLoadingInit] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [initError, setInitError] = useState(false);

  useEffect(() => {
    Promise.all([fetchCities(), fetchCargoTypes()])
      .then(([cityData, types]) => {
        setCities(cityData.cities);
        setOrigin(cityData.cities[0] ?? "");
        setDestination(cityData.cities[1] ?? "");
        setCargoTypes(types);
        setCargoType(types[0] ?? "");
      })
      .catch(() => setInitError(true))
      .finally(() => setLoadingInit(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (origin === destination) {
      setError("Origin and destination must be different cities.");
      return;
    }
    setError("");
    setSubmitted(false);
    setRecommendation("");
    setLoadingQuote(true);

    try {
      const result = await fetchQuote(origin, destination, weight, loadDate);
      setQuote(result);
      setSubmitted(true);
      setLoadingAI(true);
      try {
        const rec = await getQuoteRecommendation(
          origin, destination, weight, cargoType,
          result.railCost, result.truckCost,
          result.railDays, result.truckDays,
          result.railCO2, result.truckCO2,
        );
        setRecommendation(rec);
      } catch {
        setRecommendation("AI recommendation unavailable — but the numbers speak for themselves.");
      } finally {
        setLoadingAI(false);
      }
    } catch {
      setError("Could not fetch quote. Make sure the backend is running on port 3001.");
    } finally {
      setLoadingQuote(false);
    }
  };

  const selectClass =
    "w-full bg-[#1a2744] border border-[#2e4370] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-green-400 transition-colors disabled:opacity-40";
  const labelClass = "block text-sm font-medium text-slate-400 mb-1.5";

  if (initError) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-8 text-center">
          <p className="text-red-400 font-semibold mb-2">⚠️ Cannot reach the backend</p>
          <p className="text-slate-400 text-sm">Make sure the backend is running: <code className="text-green-400">cd backend && npm run dev</code></p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-1">Instant Freight Quote</h2>
        <p className="text-slate-400">See exactly how much you save switching from truck to rail.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-[#1a2744] rounded-2xl p-6 mb-8 border border-[#2e4370]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <div>
            <label className={labelClass}>Origin City</label>
            <select disabled={loadingInit} className={selectClass} value={origin} onChange={e => setOrigin(e.target.value)}>
              {loadingInit
                ? <option>Loading...</option>
                : cities.map(c => <option key={c}>{c}</option>)
              }
            </select>
          </div>
          <div>
            <label className={labelClass}>Destination City</label>
            <select disabled={loadingInit} className={selectClass} value={destination} onChange={e => setDestination(e.target.value)}>
              {loadingInit
                ? <option>Loading...</option>
                : cities.map(c => <option key={c}>{c}</option>)
              }
            </select>
          </div>
          <div>
            <label className={labelClass}>Cargo Type</label>
            <select disabled={loadingInit} className={selectClass} value={cargoType} onChange={e => setCargoType(e.target.value)}>
              {loadingInit
                ? <option>Loading...</option>
                : cargoTypes.map(c => <option key={c}>{c}</option>)
              }
            </select>
          </div>
          <div>
            <label className={labelClass}>Weight (tons)</label>
            <input
              type="number" min={1} max={500} value={weight}
              onChange={e => setWeight(Number(e.target.value))}
              className={selectClass}
            />
          </div>
          <div>
            <label className={labelClass}>Shipment Frequency</label>
            <select className={selectClass} value={frequency} onChange={e => setFrequency(e.target.value)}>
              <option value="one-time">One-time</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Load Date</label>
            <input
              type="date"
              value={loadDate}
              min={new Date().toISOString().split("T")[0]}
              onChange={e => setLoadDate(e.target.value)}
              className={selectClass}
            />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              disabled={loadingInit || loadingQuote}
              className="w-full bg-green-500 hover:bg-green-400 disabled:opacity-50 disabled:cursor-not-allowed text-[#0d1b2a] font-bold py-3 px-6 rounded-lg transition-colors text-base cursor-pointer flex items-center justify-center gap-2"
            >
              {loadingQuote
                ? <><span className="inline-block w-4 h-4 rounded-full border-2 border-[#0d1b2a] border-t-transparent animate-spin" /> Calculating...</>
                : "Get Quote →"
              }
            </button>
          </div>
        </div>
        {error && (
          <p className="text-red-400 text-sm mt-4 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2">
            ⚠️ {error}
          </p>
        )}
      </form>

      {submitted && quote && (
        <QuoteResults
          quote={quote}
          origin={origin}
          destination={destination}
          cargoType={cargoType}
          weight={weight}
          frequency={frequency}
          loadDate={loadDate}
          recommendation={recommendation}
          loadingAI={loadingAI}
        />
      )}
    </div>
  );
}
