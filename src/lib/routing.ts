const routeCache = new Map<string, [number, number][]>();

export async function fetchRoute(
  from: [number, number],
  to: [number, number],
  token: string
): Promise<[number, number][]> {
  const key = `${from.join(",")}->${to.join(",")}`;
  if (routeCache.has(key)) return routeCache.get(key)!;

  const url =
    `https://api.mapbox.com/directions/v5/mapbox/driving/` +
    `${from[0]},${from[1]};${to[0]},${to[1]}` +
    `?geometries=geojson&overview=full&access_token=${token}`;

  const res = await fetch(url);
  const json = await res.json();

  if (!json.routes?.[0]) {
    // Fallback: straight line with midpoint
    return [from, to];
  }

  const coords: [number, number][] = json.routes[0].geometry.coordinates;
  routeCache.set(key, coords);
  return coords;
}

/** Returns [lng, lat] position at fraction t (0–1) along a coordinate array. */
export function interpolateCoords(
  coords: [number, number][],
  t: number
): [number, number] {
  if (coords.length === 0) return [0, 0];
  if (coords.length === 1 || t <= 0) return coords[0];
  if (t >= 1) return coords[coords.length - 1];

  const target = t * (coords.length - 1);
  const lo = Math.floor(target);
  const hi = Math.min(lo + 1, coords.length - 1);
  const frac = target - lo;

  return [
    coords[lo][0] + frac * (coords[hi][0] - coords[lo][0]),
    coords[lo][1] + frac * (coords[hi][1] - coords[lo][1]),
  ];
}

/** Bearing in degrees between two coords (for truck rotation). */
export function bearing(
  from: [number, number],
  to: [number, number]
): number {
  const [lng1, lat1] = from.map((d) => (d * Math.PI) / 180);
  const [lng2, lat2] = to.map((d) => (d * Math.PI) / 180);
  const dLng = lng2 - lng1;
  const y = Math.sin(dLng) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}
