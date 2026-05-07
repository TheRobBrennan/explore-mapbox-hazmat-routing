"use client";

import { useState } from "react";
import type { ActiveTruck } from "@/types";
import { FACILITIES } from "@/lib/data";
import { TRUCK_TYPE_INFO } from "@/lib/truckTypes";
import TruckTooltip from "./TruckTooltip";

const STATUS_LABELS: Record<string, string> = {
  idle: "Idle",
  "heading-to-pickup": "→ Pickup",
  loading: "Loading",
  "en-route": "En Route",
  unloading: "Unloading",
  returning: "Returning",
};

const STATUS_COLORS: Record<string, string> = {
  idle: "text-slate-400",
  "heading-to-pickup": "text-yellow-400",
  loading: "text-orange-400",
  "en-route": "text-green-400",
  unloading: "text-blue-400",
  returning: "text-purple-400",
};

interface Props {
  trucks: ActiveTruck[];
  onDispatch: (truckId: string, originId: string, destId: string) => void;
}

export default function DispatchPanel({ trucks, onDispatch }: Props) {
  const [selectedTruck, setSelectedTruck] = useState<string | null>(null);
  const [hoveredTruck, setHoveredTruck]   = useState<string | null>(null);
  const [originId, setOriginId]           = useState("");
  const [destId, setDestId]               = useState("");

  const suppliers = FACILITIES.filter((f) => f.type === "supplier" || f.type === "both");
  const receivers = FACILITIES.filter(
    (f) => (f.type === "receiver" || f.type === "both") && f.id !== originId
  );

  const handleDispatch = () => {
    if (!selectedTruck || !originId || !destId) return;
    onDispatch(selectedTruck, originId, destId);
    setSelectedTruck(null);
    setOriginId("");
    setDestId("");
  };

  const hovered = trucks.find((t) => t.id === hoveredTruck);

  return (
    <div className="flex-1 overflow-y-auto flex flex-col gap-0">
      {/* Truck list */}
      <div className="px-3 py-2">
        <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
          Fleet — hover for details
        </h2>
        <div className="flex flex-col gap-1">
          {trucks.map((t) => {
            const isSelected = selectedTruck === t.id;
            const isIdle     = t.status === "idle";
            return (
              <div
                key={t.id}
                className="relative"
                onMouseEnter={() => setHoveredTruck(t.id)}
                onMouseLeave={() => setHoveredTruck(null)}
              >
                <button
                  onClick={() => isIdle && setSelectedTruck(isSelected ? null : t.id)}
                  className={`
                    w-full text-left rounded px-2 py-2 border transition-all text-xs
                    ${isSelected
                      ? "border-orange-500 bg-orange-950/40"
                      : isIdle
                        ? "border-slate-700 bg-slate-800/60 hover:border-slate-500"
                        : "border-slate-800 bg-slate-900/40 opacity-75 cursor-default"
                    }
                  `}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: t.color }}
                      />
                      <span className="font-medium text-slate-200">{t.name}</span>
                    </div>
                    <span className={`text-xs font-semibold ${STATUS_COLORS[t.status]}`}>
                      {STATUS_LABELS[t.status]}
                    </span>
                  </div>

                  <div className="mt-1 flex items-center gap-2 text-slate-500">
                    <span className="bg-slate-700/60 px-1 rounded font-mono">{t.type}</span>
                    <span>{t.capacityGal.toLocaleString()} gal</span>
                    <span
                      className="px-1 rounded text-white text-xs font-bold"
                      style={{ backgroundColor: "#c0392b" }}
                    >
                      Class {t.hazmatClass}
                    </span>
                    <span className="font-mono text-slate-600">{t.unNumber}</span>
                  </div>

                  {!isIdle && (
                    <div className="mt-1.5">
                      <div className="flex justify-between text-slate-500 mb-0.5">
                        <span className="capitalize">{t.status.replace(/-/g, " ")}</span>
                        <span>{Math.round(t.loadPercent)}%</span>
                      </div>
                      <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-200"
                          style={{ width: `${t.loadPercent}%`, backgroundColor: t.color }}
                        />
                      </div>
                    </div>
                  )}
                </button>

                {/* Hover tooltip — renders to the right of the sidebar */}
                {hoveredTruck === t.id && (
                  <TruckTooltip truck={t} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Dispatch form */}
      <div className="px-3 py-3 border-t border-slate-700 mt-auto">
        <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
          Dispatch
        </h2>
        {!selectedTruck ? (
          <p className="text-xs text-slate-500 italic">Select an idle truck above to dispatch</p>
        ) : (
          <div className="flex flex-col gap-2">
            {(() => {
              const truck = trucks.find((t) => t.id === selectedTruck);
              const truckInfo = truck ? TRUCK_TYPE_INFO[truck.type] : null;
              return (
                <>
                  {truckInfo?.photoUrl && (
                    <div className="overflow-hidden rounded-lg border border-slate-700">
                      <img
                        src={truckInfo.photoUrl}
                        alt={truckInfo.fullName}
                        className="w-full h-auto object-cover max-h-32"
                      />
                      {truckInfo.photoCredit && (
                        <div className="text-[10px] text-slate-500 px-2 py-1 bg-slate-900/80">
                          {truckInfo.photoCredit}
                        </div>
                      )}
                    </div>
                  )}
                  <div className="text-xs text-orange-400 font-medium">
                    {truck?.name}
                  </div>
                </>
              );
            })()}

            <div>
              <label className="text-xs text-slate-500 block mb-1">Pickup Origin</label>
              <select
                value={originId}
                onChange={(e) => { setOriginId(e.target.value); setDestId(""); }}
                className="w-full bg-slate-800 border border-slate-600 rounded px-2 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-orange-500"
              >
                <option value="">— select facility —</option>
                {suppliers.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.shortName} ({f.city}, {f.state})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-500 block mb-1">Delivery Destination</label>
              <select
                value={destId}
                onChange={(e) => setDestId(e.target.value)}
                className="w-full bg-slate-800 border border-slate-600 rounded px-2 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-orange-500"
              >
                <option value="">— select facility —</option>
                {receivers.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.shortName} ({f.city}, {f.state})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-2 mt-1">
              <button
                onClick={handleDispatch}
                disabled={!originId || !destId}
                className="flex-1 bg-orange-600 hover:bg-orange-500 disabled:bg-slate-700 disabled:text-slate-500 text-white text-xs font-semibold rounded px-3 py-2 transition-colors"
              >
                Dispatch Truck
              </button>
              <button
                onClick={() => setSelectedTruck(null)}
                className="text-xs text-slate-500 hover:text-slate-300 px-2 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
