export type TruckStatus =
  | "idle"
  | "heading-to-pickup"
  | "loading"
  | "en-route"
  | "unloading"
  | "returning";

export type HazmatClass =
  | "1.1" | "2.1" | "2.3" | "3" | "4.1" | "5.1" | "6.1" | "8";

export type TruckType = "MC-306" | "MC-307" | "MC-312" | "straight" | "van";

export interface Facility {
  id: string;
  name: string;
  shortName: string;
  type: "supplier" | "receiver" | "both";
  coords: [number, number]; // [lng, lat]
  city: string;
  state: string;
  commodities: string[];
}

export interface TruckDef {
  id: string;
  name: string;
  type: TruckType;
  capacityGal: number;
  hazmatClass: HazmatClass;
  unNumber: string;
  color: string;
}

export interface ActiveTruck extends TruckDef {
  status: TruckStatus;
  originId: string | null;
  destinationId: string | null;
  routeCoords: [number, number][];
  progress: number;      // 0–1 along current leg
  lngLat: [number, number];
  loadPercent: number;
  startedAt: number;     // Date.now() of leg start
  legDuration: number;   // ms for current leg
  completedTrips: number;
}
