# HazMat Fleet Dispatch — Routing Demo

Simulated hazmat trucking routes between Vancouver WA and Lewiston ID using Mapbox GL JS and Next.js.

## Stack

| | |
|---|---|
| Framework | Next.js 16 |
| UI | React 19 + Tailwind CSS 4 |
| Map | Mapbox GL JS 3 |
| Language | TypeScript 6 |
| Runtime | Node 22 |

## Local dev (no Docker)

```bash
cp .env.example .env   # paste your Mapbox pk.* token
npm install
npm run dev            # → http://localhost:3000
```

## Docker — development (hot reload)

Source code is volume-mounted so edits reflect instantly without rebuilding.

```bash
cp .env.example .env
npm run docker:dev          # first run: builds image then starts
npm run docker:dev:build    # force rebuild image
```

## Docker — production

Runs the optimised standalone Next.js build.

```bash
cp .env.example .env
npm run docker:start        # builds image and starts container
```

## Tear down

```bash
npm run docker:down         # stops both dev and prod containers
```

## All scripts

| Script | What it does |
|---|---|
| `npm run dev` | Local Next.js dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build locally |
| `npm run docker:dev` | Docker dev container with hot reload |
| `npm run docker:dev:build` | Same, forces image rebuild |
| `npm run docker:start` | Docker production container |
| `npm run docker:down` | Stops all containers |

## What's in the demo

- **5-truck fleet** — MC-306 fuel tanker, MC-307 chemical tanker, MC-312 acid tanker, straight truck, cargo van
- **6 hardcoded facilities** — 3 suppliers/receivers in Vancouver WA, 3 receivers in Lewiston ID (Clearwater Paper, PotlatchDeltic, H&H Chemical)
- **Full trip cycle** — depot → pickup → loading → drive → unloading → return to depot
- **Real Mapbox Directions API routes** — actual I-84 / US-12 road geometry, cached per leg
- **Adjustable sim speed** — 1× to 120× slider
- **Live status panel** — per-truck status, hazmat class, load percentage bar

## Mapbox token

Get a free token at [mapbox.com](https://account.mapbox.com/). The public token (`pk.*`) is all you need — the app only calls the Directions API and Maps SDK.

## Next steps (post-POC)

- Connect a real backend for route scheduling and dispatch orders
- Add HERE or TomTom for truck-specific hazmat routing restrictions
- Layer real-time traffic, weather events (fire, flood, closure) as toggleable overlays
- Persist trip history and replay past runs
