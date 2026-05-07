"use client";

import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import type { ActiveTruck } from "@/types";
import { FACILITIES, DEPOT, FLEET, HAZMAT_CLASS_COLORS } from "@/lib/data";
import { HAZMAT_CLASSES } from "@/lib/hazmatInfo";
import { TRUCK_TYPE_INFO } from "@/lib/truckTypes";
import { fetchRoute, interpolateCoords, bearing } from "@/lib/routing";

const TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? "";

const LOADING_MS   = 6_000;
const UNLOADING_MS = 6_000;
// 300 seconds at 1× → 15 s at 20× → 2.5 s at 120×
// Real trip is ~5.5 hrs; 1× compresses to ~5 min of animation
const DRIVE_MS     = 300_000;

export interface DispatchRequest {
  truckId: string;
  originId: string;
  destId: string;
}

interface Props {
  dispatchQueue: React.MutableRefObject<DispatchRequest[]>;
  simSpeed: number;
  onDisplayUpdate: (trucks: ActiveTruck[]) => void;
}

// ─── helpers ──────────────────────────────────────────────────────────────────

function makeTrucks(): ActiveTruck[] {
  return FLEET.map((def) => ({
    ...def,
    status: "idle" as const,
    originId: null,
    destinationId: null,
    routeCoords: [] as [number, number][],
    progress: 0,
    lngLat: [...DEPOT.coords] as [number, number],
    loadPercent: 0,
    startedAt: 0,
    legDuration: 0,
    completedTrips: 0,
  }));
}

// The SVG truck faces RIGHT (east). Compass bearing 0 = north, so we subtract
// 90° to convert compass → CSS rotation. The SVG lives inside a square wrapper
// div that Mapbox anchors at its center — this keeps the lat/lng pin stable
// regardless of heading.
function truckMarkerHTML(color: string, compassBearing: number, status: string): string {
  const cssRot = compassBearing - 90;
  const idle   = status === "idle";
  const dwell  = status === "loading" || status === "unloading";
  const dcolor = HAZMAT_CLASS_COLORS["3"];
  return `
    <div style="
      position:relative;
      width:52px; height:52px;
      display:flex; align-items:center; justify-content:center;
      transform:rotate(${cssRot}deg);
      transform-origin:center center;
      opacity:${idle ? 0.45 : 1};
      filter:drop-shadow(0 2px 6px rgba(0,0,0,0.8));
      overflow:visible;
      transition:opacity 0.3s;
    ">
      ${dwell ? `<div class="pulse-ring" style="
        position:absolute; inset:4px; border-radius:50%;
        border:2px solid ${color};
      "></div>` : ""}
      <svg xmlns="http://www.w3.org/2000/svg" width="46" height="26" viewBox="0 0 46 26">
        <!-- trailer -->
        <rect x="0" y="5" width="30" height="16" rx="2" fill="${color}" opacity="0.88"/>
        <!-- cab -->
        <rect x="30" y="7" width="13" height="13" rx="2" fill="${color}"/>
        <rect x="31" y="8" width="11" height="7" rx="1" fill="rgba(255,255,255,0.22)"/>
        <!-- wheels -->
        <circle cx="8"  cy="23" r="3.5" fill="#0f172a" stroke="${color}" stroke-width="1.5"/>
        <circle cx="20" cy="23" r="3.5" fill="#0f172a" stroke="${color}" stroke-width="1.5"/>
        <circle cx="37" cy="23" r="3.5" fill="#0f172a" stroke="${color}" stroke-width="1.5"/>
        <!-- hazmat diamond -->
        <polygon points="15,8 20,13 15,18 10,13"
                 fill="${dcolor}" opacity="0.95" stroke="white" stroke-width="0.7"/>
      </svg>
    </div>`;
}

function truckPopupHTML(truck: ActiveTruck): string {
  const hz  = HAZMAT_CLASSES[truck.hazmatClass];
  const ti  = TRUCK_TYPE_INFO[truck.type];
  const bg  = hz?.bgColor ?? "#334155";
  const tc  = hz?.textColor ?? "#fff";
  return `
    <div style="font-family:system-ui,sans-serif;font-size:12px;min-width:240px;max-width:280px">
      ${ti?.photoUrl ? `
        <div style="margin:-12px -16px 10px;overflow:hidden;border-radius:8px 8px 0 0;max-height:130px">
          <img src="${ti.photoUrl}" alt="${ti.fullName}"
               style="width:100%;object-fit:cover;max-height:130px;display:block"/>
          <div style="font-size:9px;color:#64748b;padding:2px 6px;background:#0f172a">
            ${ti.photoCredit}
          </div>
        </div>` : ""}
      <div style="font-weight:700;font-size:13px;color:#f1f5f9;margin-bottom:3px">${truck.name}</div>
      <div style="color:#94a3b8;margin-bottom:8px;font-size:11px">${ti?.fullName ?? truck.type}</div>
      <div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:10px">
        <svg width="52" height="52" viewBox="0 0 100 100" style="flex-shrink:0">
          <rect x="7" y="7" width="86" height="86" rx="4"
            fill="${bg}" transform="rotate(45 50 50)" stroke="white" stroke-width="3"/>
          <text x="50" y="82" text-anchor="middle" fill="${tc}"
            font-size="20" font-weight="bold" font-family="sans-serif">${truck.hazmatClass}</text>
          <text x="50" y="50" text-anchor="middle" fill="${tc}"
            font-size="24" font-family="sans-serif" dominant-baseline="middle">${hz?.symbol ?? ""}</text>
        </svg>
        <div>
          <div style="color:#f97316;font-weight:600;margin-bottom:2px">${hz?.label ?? ""}</div>
          <div style="color:#94a3b8;line-height:1.5">${hz?.description?.slice(0, 110) ?? ""}…</div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:auto 1fr;gap:3px 8px;color:#94a3b8;font-size:11px">
        <span>Capacity</span><span style="color:#cbd5e1">${truck.capacityGal.toLocaleString()} gal</span>
        <span>UN#</span><span style="color:#cbd5e1;font-family:monospace">${truck.unNumber}</span>
        <span>Class</span><span style="color:#cbd5e1">Class ${truck.hazmatClass}</span>
      </div>
      ${hz ? `<div style="margin-top:8px;background:#450a0a;border:1px solid #7f1d1d;border-radius:4px;padding:6px">
        <div style="color:#fca5a5;font-size:10px;font-weight:600;margin-bottom:2px">⚠ EMERGENCY RESPONSE</div>
        <div style="color:#fecaca;font-size:10px;line-height:1.5">${hz.emergency}</div>
      </div>` : ""}
    </div>
  `;
}

function facilityEl(shortName: string, type: string, isDepot: boolean): HTMLElement {
  const icon = isDepot ? "🏭" : type === "supplier" ? "⚗️" : type === "receiver" ? "🏗️" : "🔄";
  const bg   = isDepot ? "#7c3aed" : type === "supplier" ? "#b45309" : "#1d4ed8";
  const el   = document.createElement("div");
  // z-index:50 ensures facility labels always render above the truck SVG markers
  el.style.cssText = `position:relative;z-index:50;background:${bg};
    border:2px solid rgba(255,255,255,0.25);border-radius:6px;
    padding:3px 6px;font:600 10px/1.3 system-ui,sans-serif;color:white;white-space:nowrap;
    box-shadow:0 2px 6px rgba(0,0,0,0.5);display:flex;align-items:center;gap:4px;cursor:pointer;
    max-width:120px;overflow:hidden`;
  el.innerHTML = `<span style="font-size:11px">${icon}</span><span>${shortName}</span>`;
  return el;
}

// ─── component ────────────────────────────────────────────────────────────────

export default function HazmatMap({ dispatchQueue, simSpeed, onDisplayUpdate }: Props) {
  const containerRef  = useRef<HTMLDivElement>(null);
  const mapRef        = useRef<mapboxgl.Map | null>(null);
  const mapReady      = useRef(false);

  // All simulation state lives here – never touches React setState per frame
  const trucksRef     = useRef<ActiveTruck[]>(makeTrucks());
  const markers       = useRef(new Map<string, mapboxgl.Marker>());
  const pending       = useRef(new Set<string>()); // in-flight route fetches
  const animFrame     = useRef<number | null>(null);
  const syncInterval  = useRef<ReturnType<typeof setInterval> | null>(null);

  // Keep prop refs current so closures don't go stale
  const simSpeedRef   = useRef(simSpeed);
  const displayCbRef  = useRef(onDisplayUpdate);
  useEffect(() => { simSpeedRef.current = simSpeed; },        [simSpeed]);
  useEffect(() => { displayCbRef.current = onDisplayUpdate; }, [onDisplayUpdate]);

  // ── init map (once) ────────────────────────────────────────────────────────
  useEffect(() => {
    if (!containerRef.current || mapRef.current || !TOKEN) return;

    mapboxgl.accessToken = TOKEN;
    const m = new mapboxgl.Map({
      container: containerRef.current,
      style: "mapbox://styles/mapbox/dark-v11",
      center: [-119.87, 46.0],
      zoom: 7,
      pitch: 30,
    });
    mapRef.current = m;
    m.addControl(new mapboxgl.NavigationControl(), "top-right");

    m.on("load", () => {
      mapReady.current = true;

      // Depot marker
      new mapboxgl.Marker({ element: facilityEl(DEPOT.shortName, "both", true) })
        .setLngLat(DEPOT.coords)
        .setPopup(new mapboxgl.Popup({ offset: 14 }).setHTML(
          `<strong>${DEPOT.name}</strong><br><span style="color:#94a3b8">${DEPOT.city}, ${DEPOT.state}</span>`
        ))
        .addTo(m);

      // Facility markers
      FACILITIES.forEach((f) => {
        new mapboxgl.Marker({ element: facilityEl(f.shortName, f.type, false) })
          .setLngLat(f.coords)
          .setPopup(new mapboxgl.Popup({ offset: 14 }).setHTML(
            `<strong>${f.name}</strong><br>
             <span style="color:#94a3b8">${f.city}, ${f.state}</span><br>
             <div style="margin-top:6px;color:#cbd5e1;font-size:12px">${f.commodities.join(", ")}</div>`
          ))
          .addTo(m);
      });

      // Truck markers (one per truck, never re-created)
      trucksRef.current.forEach((t) => {
        const el = document.createElement("div");
        el.className = "truck-marker";
        el.innerHTML = truckMarkerHTML(t.color, 0, "idle");

        const popup = new mapboxgl.Popup({ offset: 16, maxWidth: "280px" })
          .setHTML(truckPopupHTML(t));

        const mk = new mapboxgl.Marker({ element: el, anchor: "center" })
          .setLngLat(t.lngLat)
          .setPopup(popup)
          .addTo(m);

        // Refresh popup content when opened so it shows current status
        el.addEventListener("click", () => {
          const current = trucksRef.current.find((x) => x.id === t.id);
          if (current) popup.setHTML(truckPopupHTML(current));
        });

        markers.current.set(t.id, mk);
      });

      // ── animation loop ──────────────────────────────────────────────────
      const tick = () => {
        const now = Date.now();

        // Drain dispatch queue (sync, then kick async route fetch)
        while (dispatchQueue.current.length > 0) {
          const req = dispatchQueue.current.shift()!;
          beginTrip(req.truckId, req.originId, req.destId);
        }

        trucksRef.current.forEach((truck) => {
          if (truck.status === "idle") return;

          const speed   = simSpeedRef.current;
          const elapsed = now - truck.startedAt;

          // ── dwell states ──────────────────────────────────────────────
          if (truck.status === "loading") {
            const pct = Math.min((elapsed / (LOADING_MS / speed)) * 100, 100);
            mutate(truck.id, { loadPercent: pct });
            if (elapsed >= LOADING_MS / speed) transitionToEnRoute(truck);
            return;
          }

          if (truck.status === "unloading") {
            const pct = Math.max(100 - (elapsed / (UNLOADING_MS / speed)) * 100, 0);
            mutate(truck.id, { loadPercent: pct });
            if (elapsed >= UNLOADING_MS / speed) transitionToReturning(truck);
            return;
          }

          // ── driving states ────────────────────────────────────────────
          // Waiting for route to load – truck stays put
          if (truck.routeCoords.length < 2) return;

          const legDur   = truck.legDuration;
          const progress = Math.min(elapsed / legDur, 1);
          const pos      = interpolateCoords(truck.routeCoords, progress);
          const ahead    = interpolateCoords(truck.routeCoords, Math.min(progress + 0.005, 1));
          const hdg      = bearing(pos, ahead);

          // Update DOM directly – no React setState
          const mk = markers.current.get(truck.id);
          if (mk) {
            mk.setLngLat(pos);
            mk.getElement().innerHTML = truckMarkerHTML(truck.color, hdg, truck.status);
          }
          mutate(truck.id, { lngLat: pos, progress });

          if (progress >= 1) {
            if (truck.status === "heading-to-pickup") {
              const origin = FACILITIES.find((f) => f.id === truck.originId)!;
              mk?.setLngLat(origin.coords);
              mk?.getElement().innerHTML && (mk.getElement().innerHTML = truckMarkerHTML(truck.color, 0, "loading"));
              removeRoute(truck.id);
              mutate(truck.id, { status: "loading", lngLat: origin.coords, routeCoords: [], loadPercent: 0, startedAt: now });
            } else if (truck.status === "en-route") {
              const dest = FACILITIES.find((f) => f.id === truck.destinationId)!;
              mk?.setLngLat(dest.coords);
              mk && (mk.getElement().innerHTML = truckMarkerHTML(truck.color, 0, "unloading"));
              removeRoute(truck.id);
              mutate(truck.id, { status: "unloading", lngLat: dest.coords, routeCoords: [], loadPercent: 100, startedAt: now });
            } else if (truck.status === "returning") {
              mk?.setLngLat(DEPOT.coords);
              mk && (mk.getElement().innerHTML = truckMarkerHTML(truck.color, 0, "idle"));
              removeRoute(truck.id);
              mutate(truck.id, {
                status: "idle", lngLat: DEPOT.coords, progress: 0,
                routeCoords: [], originId: null, destinationId: null,
              });
            }
          }
        });

        animFrame.current = requestAnimationFrame(tick);
      };

      animFrame.current = requestAnimationFrame(tick);

      // Push display state to sidebar at ~5fps – not every animation frame
      syncInterval.current = setInterval(() => {
        displayCbRef.current([...trucksRef.current]);
      }, 200);
    });

    return () => {
      if (animFrame.current)    cancelAnimationFrame(animFrame.current);
      if (syncInterval.current) clearInterval(syncInterval.current);
      mapRef.current?.remove();
      mapRef.current = null;
      mapReady.current = false;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── simulation helpers (stable closures over refs) ─────────────────────────

  function mutate(id: string, patch: Partial<ActiveTruck>) {
    trucksRef.current = trucksRef.current.map((t) => (t.id === id ? { ...t, ...patch } : t));
  }

  function drawRoute(id: string, coords: [number, number][], color: string) {
    const m = mapRef.current;
    if (!m || !mapReady.current) return;
    const src = `route-${id}`;
    const lyr = `route-line-${id}`;
    const geo: GeoJSON.Feature<GeoJSON.LineString> = { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: coords } };
    if (m.getSource(src)) {
      (m.getSource(src) as mapboxgl.GeoJSONSource).setData(geo);
    } else {
      m.addSource(src, { type: "geojson", data: geo });
      m.addLayer({
        id: lyr, type: "line", source: src,
        layout: { "line-join": "round", "line-cap": "round" },
        paint: { "line-color": color, "line-width": 4, "line-opacity": 0.75 },
      });
    }
  }

  function removeRoute(id: string) {
    const m = mapRef.current;
    if (!m || !mapReady.current) return;
    if (m.getLayer(`route-line-${id}`)) m.removeLayer(`route-line-${id}`);
    if (m.getSource(`route-${id}`))     m.removeSource(`route-${id}`);
  }

  function startFetch(
    key: string,
    from: [number, number],
    to: [number, number],
    routeId: string,
    color: string,
    onDone: (coords: [number, number][]) => void,
    fitView = false
  ) {
    if (pending.current.has(key)) return;
    pending.current.add(key);
    fetchRoute(from, to, TOKEN).then((coords) => {
      pending.current.delete(key);
      drawRoute(routeId, coords, color);
      onDone(coords);
      if (fitView && mapRef.current && coords.length >= 2) {
        const bounds = coords.reduce(
          (b, c) => b.extend(c as mapboxgl.LngLatLike),
          new mapboxgl.LngLatBounds(coords[0], coords[0])
        );
        mapRef.current.fitBounds(bounds, { padding: 40, maxZoom: 16, duration: 1200 });
      }
    });
  }

  function beginTrip(truckId: string, originId: string, destId: string) {
    const truck = trucksRef.current.find((t) => t.id === truckId);
    if (!truck || truck.status !== "idle") return;
    const origin = FACILITIES.find((f) => f.id === originId);
    const dest = FACILITIES.find((f) => f.id === destId);
    if (!origin || !dest) return;

    mutate(truckId, {
      status: "heading-to-pickup",
      originId,
      destinationId: destId,
      routeCoords: [],
      progress: 0,
      loadPercent: 0,
      startedAt: Date.now(),
      legDuration: DRIVE_MS / simSpeedRef.current,
    });

    // Fit view to full trip corridor (depot → pickup → delivery → depot)
    const allPoints = [truck.lngLat, origin.coords, dest.coords, DEPOT.coords];
    const bounds = allPoints.reduce(
      (b, c) => b.extend(c as mapboxgl.LngLatLike),
      new mapboxgl.LngLatBounds(allPoints[0], allPoints[0])
    );
    if (mapRef.current) {
      mapRef.current.fitBounds(bounds, { padding: 40, maxZoom: 16, duration: 1200 });
    }

    startFetch(`${truckId}-htp`, truck.lngLat, origin.coords, truckId, truck.color, (coords) => {
      mutate(truckId, { routeCoords: coords, startedAt: Date.now(), legDuration: DRIVE_MS / simSpeedRef.current });
    }, false);
  }

  function transitionToEnRoute(truck: ActiveTruck) {
    const origin = FACILITIES.find((f) => f.id === truck.originId);
    const dest   = FACILITIES.find((f) => f.id === truck.destinationId);
    if (!origin || !dest) return;

    mutate(truck.id, { status: "en-route", loadPercent: 100, routeCoords: [], startedAt: Date.now(), legDuration: DRIVE_MS / simSpeedRef.current });

    startFetch(`${truck.id}-er`, origin.coords, dest.coords, truck.id, truck.color, (coords) => {
      mutate(truck.id, { routeCoords: coords, startedAt: Date.now(), legDuration: DRIVE_MS / simSpeedRef.current });
      markers.current.get(truck.id)?.getElement().innerHTML && (markers.current.get(truck.id)!.getElement().innerHTML = truckMarkerHTML(truck.color, 0, "en-route"));
    });
  }

  function transitionToReturning(truck: ActiveTruck) {
    const dest = FACILITIES.find((f) => f.id === truck.destinationId);
    if (!dest) return;

    mutate(truck.id, {
      status: "returning",
      loadPercent: 0,
      routeCoords: [],
      startedAt: Date.now(),
      legDuration: DRIVE_MS / simSpeedRef.current,
      completedTrips: truck.completedTrips + 1,
    });

    startFetch(`${truck.id}-ret`, dest.coords, DEPOT.coords, truck.id, truck.color, (coords) => {
      mutate(truck.id, { routeCoords: coords, startedAt: Date.now(), legDuration: DRIVE_MS / simSpeedRef.current });
      markers.current.get(truck.id)?.getElement().innerHTML && (markers.current.get(truck.id)!.getElement().innerHTML = truckMarkerHTML(truck.color, 0, "returning"));
    });
  }

  // ── render ─────────────────────────────────────────────────────────────────

  if (!TOKEN) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-950 text-slate-400 flex-col gap-3">
        <div className="text-4xl">🗺️</div>
        <p className="text-sm">
          Add <code className="bg-slate-800 px-1 rounded">NEXT_PUBLIC_MAPBOX_TOKEN</code> to your{" "}
          <code className="bg-slate-800 px-1 rounded">.env</code> file.
        </p>
      </div>
    );
  }

  return <div ref={containerRef} className="w-full h-full" />;
}
