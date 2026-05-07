"use client";

import dynamic from "next/dynamic";
import { useState, useRef, useCallback } from "react";
import type { ActiveTruck } from "@/types";
import { FLEET, DEPOT } from "@/lib/data";
import DispatchPanel from "@/components/DispatchPanel";
import type { DispatchRequest } from "@/components/HazmatMap";

const HazmatMap = dynamic(() => import("@/components/HazmatMap"), { ssr: false });

const initialDisplay: ActiveTruck[] = FLEET.map((def) => ({
  ...def,
  status: "idle",
  originId: null,
  destinationId: null,
  routeCoords: [],
  progress: 0,
  lngLat: [...DEPOT.coords] as [number, number],
  loadPercent: 0,
  startedAt: 0,
  legDuration: 0,
  completedTrips: 0,
}));

export default function Home() {
  // Display-only state — updated by HazmatMap at ~5fps for the sidebar
  const [displayTrucks, setDisplayTrucks] = useState<ActiveTruck[]>(initialDisplay);
  const [simSpeed, setSimSpeed] = useState(10);

  // Queue that HazmatMap drains each animation frame
  const dispatchQueue = useRef<DispatchRequest[]>([]);

  const handleDispatch = useCallback(
    (truckId: string, originId: string, destId: string) => {
      dispatchQueue.current.push({ truckId, originId, destId });
    },
    []
  );

  const handleDisplayUpdate = useCallback((trucks: ActiveTruck[]) => {
    setDisplayTrucks(trucks);
  }, []);

  const completedTrips = displayTrucks.reduce((s, t) => s + t.completedTrips, 0);
  const activeCount    = displayTrucks.filter((t) => t.status !== "idle").length;

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950">
      {/* Sidebar */}
      <div className="w-80 flex-shrink-0 flex flex-col bg-slate-900 border-r border-slate-700 z-10 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-b from-slate-800 to-slate-900 px-4 py-3 border-b border-slate-700">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-7 h-7 flex-shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <polygon points="50,5 95,95 5,95" fill="#c0392b" stroke="#e74c3c" strokeWidth="3"/>
                <text x="50" y="75" textAnchor="middle" fill="white" fontSize="38" fontWeight="bold">☣</text>
              </svg>
            </div>
            <div>
              <h1 className="text-sm font-bold text-white leading-tight">HAZMAT FLEET DISPATCH</h1>
              <p className="text-xs text-slate-400">Vancouver WA ↔ Lewiston ID</p>
            </div>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-xs text-slate-400 w-20 flex-shrink-0">Speed: {simSpeed}×</span>
            <input
              type="range" min={1} max={120} value={simSpeed}
              onChange={(e) => setSimSpeed(Number(e.target.value))}
              className="flex-1 h-1 accent-orange-500"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="flex border-b border-slate-700 text-xs">
          <div className="flex-1 text-center py-2">
            <div className="text-orange-400 font-bold text-base">{activeCount}</div>
            <div className="text-slate-500">Active</div>
          </div>
          <div className="flex-1 text-center py-2 border-x border-slate-700">
            <div className="text-green-400 font-bold text-base">
              {displayTrucks.filter((t) => t.status === "idle").length}
            </div>
            <div className="text-slate-500">Idle</div>
          </div>
          <div className="flex-1 text-center py-2">
            <div className="text-blue-400 font-bold text-base">{completedTrips}</div>
            <div className="text-slate-500">Completed</div>
          </div>
        </div>

        <DispatchPanel trucks={displayTrucks} onDispatch={handleDispatch} />
      </div>

      {/* Map */}
      <div className="flex-1 relative">
        <HazmatMap
          dispatchQueue={dispatchQueue}
          simSpeed={simSpeed}
          onDisplayUpdate={handleDisplayUpdate}
        />
      </div>
    </div>
  );
}
