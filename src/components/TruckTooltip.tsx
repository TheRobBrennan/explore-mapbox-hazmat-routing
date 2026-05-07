"use client";

import type { ActiveTruck } from "@/types";
import { HAZMAT_CLASSES } from "@/lib/hazmatInfo";
import { TRUCK_TYPE_INFO } from "@/lib/truckTypes";

interface Props {
  truck: ActiveTruck;
}

function HazmatDiamond({ cls, size = 64 }: { cls: string; size?: number }) {
  const info = HAZMAT_CLASSES[cls];
  if (!info) return null;
  const half = size / 2;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="flex-shrink-0">
      <rect
        x="7" y="7" width="86" height="86" rx="4"
        fill={info.bgColor}
        transform="rotate(45 50 50)"
        stroke="white" strokeWidth="3"
      />
      <text
        x="50" y="82"
        textAnchor="middle"
        fill={info.textColor}
        fontSize="22"
        fontWeight="bold"
        fontFamily="sans-serif"
      >
        {cls}
      </text>
      <text
        x="50" y="50"
        textAnchor="middle"
        fill={info.textColor}
        fontSize="26"
        fontFamily="sans-serif"
        dominantBaseline="middle"
      >
        {info.symbol}
      </text>
    </svg>
  );
}

export default function TruckTooltip({ truck }: Props) {
  const hazmat = HAZMAT_CLASSES[truck.hazmatClass];
  const typeInfo = TRUCK_TYPE_INFO[truck.type];

  return (
    <div
      className="absolute left-full top-0 ml-2 z-50 w-80 bg-slate-800 border border-slate-600 rounded-lg shadow-2xl overflow-hidden pointer-events-none"
      style={{ maxHeight: "90vh", overflowY: "auto" }}
    >
      {/* Real photo */}
      {typeInfo?.photoUrl && (
        <div className="relative bg-slate-950">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={typeInfo.photoUrl}
            alt={typeInfo.fullName}
            className="w-full object-cover"
            style={{ maxHeight: 140 }}
          />
          <div className="absolute bottom-0 left-0 right-0 px-2 py-1 bg-gradient-to-t from-slate-950/90 to-transparent">
            <p className="text-xs text-slate-500">{typeInfo.photoCredit}</p>
          </div>
        </div>
      )}

      {/* Schematic illustration */}
      <div className="bg-slate-900 px-3 pt-2 pb-1 border-b border-slate-700">
        <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">
          {typeInfo?.fullName ?? truck.type}
        </div>
        <div
          className="w-full"
          dangerouslySetInnerHTML={{ __html: typeInfo?.svgPath ?? "" }}
        />
      </div>

      {/* Truck specs */}
      {typeInfo && (
        <div className="px-3 py-2 border-b border-slate-700 text-xs text-slate-300 space-y-1">
          <p className="text-slate-400 leading-relaxed">{typeInfo.description}</p>
          <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-slate-400">
            <span className="text-slate-500">Capacity</span>
            <span>{typeInfo.capacity}</span>
            <span className="text-slate-500">Axles</span>
            <span>{typeInfo.axles}</span>
            <span className="text-slate-500">Typical use</span>
            <span>{typeInfo.typicalUse}</span>
          </div>
        </div>
      )}

      {/* Hazmat class */}
      {hazmat && (
        <div className="px-3 py-3">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Hazmat Class {truck.hazmatClass}
          </div>
          <div className="flex gap-3 items-start">
            <HazmatDiamond cls={truck.hazmatClass} size={64} />
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-white mb-1">{hazmat.label}</div>
              <div className="text-xs text-slate-400 leading-relaxed">{hazmat.description}</div>
            </div>
          </div>

          <div className="mt-2">
            <div className="text-xs text-slate-500 mb-1">Common examples</div>
            <div className="flex flex-wrap gap-1">
              {hazmat.examples.map((ex) => (
                <span
                  key={ex}
                  className="text-xs bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded"
                >
                  {ex}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-2 bg-red-950/40 border border-red-900/50 rounded p-2">
            <div className="text-xs font-semibold text-red-400 mb-0.5">Emergency Response</div>
            <div className="text-xs text-slate-400 leading-relaxed">{hazmat.emergency}</div>
          </div>

          <div className="mt-2 text-xs text-slate-500">
            UN# <span className="text-slate-300 font-mono">{truck.unNumber}</span>
          </div>
        </div>
      )}
    </div>
  );
}
