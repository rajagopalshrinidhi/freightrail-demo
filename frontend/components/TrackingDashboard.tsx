import { useState, useEffect } from "react";
import { fetchShipments } from "../services/claude";
import type { MockShipment } from "../types";
import ShipmentMap from "./ShipmentMap";

const STATUS_COLORS: Record<string, string> = {
  "Picked Up": "bg-slate-500/20 text-slate-400 border-slate-500/30",
  "At Rail Yard": "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  "In Transit": "bg-blue-500/20 text-blue-400 border-blue-500/30",
  "Arriving Today": "bg-green-500/20 text-green-400 border-green-500/30",
  "Delivered": "bg-slate-500/20 text-slate-300 border-slate-500/30",
};

function MilestoneTimeline({ milestones }: { milestones: MockShipment["milestones"] }) {
  return (
    <div className="flex items-center gap-0 w-full">
      {milestones.map((m, i) => (
        <div key={m.label} className="flex items-center flex-1 last:flex-none">
          <div className="flex flex-col items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm border-2 transition-all
                ${m.active ? "border-green-400 bg-green-500/20 text-green-400" : ""}
                ${m.done ? "border-green-600 bg-green-600 text-white" : ""}
                ${!m.done && !m.active ? "border-[#2e4370] bg-[#1a2744] text-slate-600" : ""}
              `}
            >
              {m.done ? "✓" : i + 1}
            </div>
            <span
              className={`text-xs mt-1.5 whitespace-nowrap font-medium
                ${m.active ? "text-green-400" : m.done ? "text-slate-300" : "text-slate-600"}
              `}
            >
              {m.label}
            </span>
          </div>
          {i < milestones.length - 1 && (
            <div className={`flex-1 h-0.5 mb-5 mx-1 ${m.done ? "bg-green-600" : "bg-[#2e4370]"}`} />
          )}
        </div>
      ))}
    </div>
  );
}

function ShipmentCard({ shipment, selected, onClick }: { shipment: MockShipment; selected: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left rounded-xl p-4 border transition-all cursor-pointer
        ${selected
          ? "border-green-500 bg-green-500/10"
          : "border-[#2e4370] bg-[#1a2744] hover:border-green-500/50"
        }`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <p className="text-white font-bold text-sm">#{shipment.id}</p>
          <p className="text-slate-400 text-xs mt-0.5">{shipment.origin} → {shipment.destination}</p>
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${STATUS_COLORS[shipment.status]}`}>
          {shipment.status}
        </span>
      </div>
      <div className="flex items-center gap-3 text-xs text-slate-500 mt-2">
        <span>📦 {shipment.cargo}</span>
        <span>⚖️ {shipment.weightTons}t</span>
      </div>
      {/* Mini progress bar */}
      <div className="mt-3 h-1.5 bg-[#0d1b2a] rounded-full overflow-hidden">
        <div
          className="h-full bg-green-500 rounded-full transition-all duration-700"
          style={{ width: `${shipment.progressPct}%` }}
        />
      </div>
      <p className="text-xs text-slate-500 mt-1">{shipment.progressPct}% complete</p>
    </button>
  );
}

export default function TrackingDashboard() {
  const [shipments, setShipments] = useState<MockShipment[]>([]);
  const [selected, setSelected] = useState<MockShipment | null>(null);

  useEffect(() => {
    fetchShipments().then((data: MockShipment[]) => {
      setShipments(data);
      setSelected(data[0] ?? null);
    });
  }, []);

  if (!selected) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-1">Shipment Tracker</h2>
          <p className="text-slate-400">Real-time visibility across your entire rail network.</p>
        </div>
        <div className="text-slate-500 text-sm">Loading shipments...</div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-1">Shipment Tracker</h2>
        <p className="text-slate-400">Real-time visibility across your entire rail network.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: shipment list */}
        <div className="space-y-3">
          {shipments.map((s) => (
            <ShipmentCard
              key={s.id}
              shipment={s}
              selected={selected.id === s.id}
              onClick={() => setSelected(s)}
            />
          ))}
        </div>

        {/* Right: detail panel */}
        <div className="lg:col-span-2 space-y-5">
          {/* Header */}
          <div className="bg-[#1a2744] rounded-2xl p-5 border border-[#2e4370]">
            <div className="flex items-start justify-between flex-wrap gap-3 mb-4">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-xl font-black text-white">#{selected.id}</h3>
                  <span className={`text-xs px-2.5 py-1 rounded-full border font-semibold ${STATUS_COLORS[selected.status]}`}>
                    {selected.status}
                  </span>
                </div>
                <p className="text-slate-400 text-sm">
                  {selected.origin} <span className="text-green-400">→</span> {selected.destination}
                </p>
              </div>
              <div className="text-right">
                <p className="text-green-400 font-bold text-lg">{selected.etaLabel}</p>
                <p className="text-slate-500 text-xs">Updated {selected.lastUpdated}</p>
              </div>
            </div>

            {/* Metadata row */}
            <div className="grid grid-cols-3 gap-3 mb-5">
              <div className="bg-[#0d1b2a] rounded-lg p-3 border border-[#2e4370]">
                <p className="text-xs text-slate-400 mb-0.5">Cargo</p>
                <p className="text-white text-sm font-semibold">{selected.cargo}</p>
              </div>
              <div className="bg-[#0d1b2a] rounded-lg p-3 border border-[#2e4370]">
                <p className="text-xs text-slate-400 mb-0.5">Weight</p>
                <p className="text-white text-sm font-semibold">{selected.weightTons} tons</p>
              </div>
              <div className="bg-[#0d1b2a] rounded-lg p-3 border border-[#2e4370]">
                <p className="text-xs text-slate-400 mb-0.5">Current Location</p>
                <p className="text-white text-sm font-semibold">{selected.currentLocation}</p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mb-1 flex justify-between text-xs text-slate-500">
              <span>{selected.origin.split(",")[0]}</span>
              <span className="text-green-400 font-semibold">{selected.progressPct}%</span>
              <span>{selected.destination.split(",")[0]}</span>
            </div>
            <div className="h-2 bg-[#0d1b2a] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-600 to-green-400 rounded-full transition-all duration-700"
                style={{ width: `${selected.progressPct}%` }}
              />
            </div>
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden border border-[#2e4370]">
            <ShipmentMap
              key={selected.id}
              originCoords={selected.originCoords}
              destinationCoords={selected.destinationCoords}
              currentCoords={selected.currentCoords}
              originLabel={selected.origin.split(",")[0]}
              destinationLabel={selected.destination.split(",")[0]}
              currentLabel={selected.currentLocation}
            />
          </div>

          {/* Milestone Timeline */}
          <div className="bg-[#1a2744] rounded-2xl p-5 border border-[#2e4370]">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-5">Shipment Milestones</h4>
            <MilestoneTimeline milestones={selected.milestones} />
          </div>
        </div>
      </div>
    </div>
  );
}
