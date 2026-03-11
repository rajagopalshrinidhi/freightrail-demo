# 🚂 Freightrail Demo

> AI-first rail freight quoting engine & shipment tracking dashboard.  
> Built for the Freightrail Founding Engineer interview — March 2026.

---

## What it does

### Tab 1 — Instant Freight Quote
- Select origin, destination, cargo type, weight, and shipment frequency
- Side-by-side **Rail vs. Truck** comparison: cost, transit time, CO₂ emissions
- Green savings banner: dollar savings, % cost reduction, annual savings, CO₂ avoided
- AI-generated recommendation via **Claude** (`claude-sonnet-4-5`)

### Tab 2 — Shipment Tracker
- 3 live mock shipments (TRN-1042, TRN-1039, TRN-1051)
- Dark Leaflet map with route line, travelled segment, and current position pin
- Milestone timeline: Picked Up → At Rail Yard → In Transit → Arriving → Delivered
- ETA, last updated, cargo metadata

---

## Stack

| Layer | Tech |
|---|---|
| Frontend | React 19 + TypeScript + Vite 7 |
| Styling | Tailwind CSS v4 |
| Map | Leaflet.js + react-leaflet (CARTO dark tiles) |
| Backend | Express + TypeScript (Node) |
| AI | Claude API (`claude-sonnet-4-5`) |
| Data | Hardcoded corridors + mock shipments |

---

## Project structure

```
freightrail-demo/
├── package.json          ← root: one command to run everything
├── backend/
│   ├── .env              ← ANTHROPIC_API_KEY goes here (see .env.example)
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── index.ts
│       ├── data/
│       │   ├── corridors.ts   ← pricing logic + 8 hardcoded rail corridors
│       │   └── shipments.ts   ← 3 mock shipments
│       └── routes/
│           ├── claude.ts      ← POST /api/claude/quote
│           ├── corridors.ts   ← GET  /api/corridors/cities + /cargo-types
│           ├── quote.ts       ← POST /api/quote
│           └── shipments.ts   ← GET  /api/shipments + /api/shipments/:id
└── frontend/
    ├── package.json
    ├── types.ts               ← shared interfaces
    ├── services/claude.ts     ← all API calls to backend
    └── components/
        ├── QuoteEngine.tsx
        ├── QuoteResults.tsx
        ├── TrackingDashboard.tsx
        └── ShipmentMap.tsx
```

---

## Running locally

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Configure the Claude API key

```bash
cp backend/.env.example backend/.env
# then edit backend/.env and set ANTHROPIC_API_KEY=sk-ant-...
```

### 3. Start both servers

```bash
npm run dev
```

- Frontend → http://localhost:5173  
- Backend  → http://localhost:3001

> The quote engine and shipment tracker work without an API key.  
> The AI recommendation requires a valid `ANTHROPIC_API_KEY` in `backend/.env`.

---

## Backend API

| Method | Route | Description |
|---|---|---|
| GET | `/health` | Health check + Claude key status |
| GET | `/api/corridors` | All 8 rail corridors |
| GET | `/api/corridors/cities` | City list + coordinates |
| GET | `/api/corridors/cargo-types` | Cargo type list |
| POST | `/api/quote` | Calculate rail vs truck quote |
| GET | `/api/shipments` | All mock shipments |
| GET | `/api/shipments/:id` | Single shipment by ID |
| POST | `/api/claude/quote` | AI recommendation from Claude |

---

## Pricing model

| | Rate |
|---|---|
| Rail | $0.11 / ton-mile + $200 drayage |
| Truck | $0.15 / ton-mile |
| Rail CO₂ | 35 g / ton-mile |
| Truck CO₂ | 161 g / ton-mile |

Supports 8 hardcoded US freight corridors. Unknown city pairs interpolate via haversine distance.
