export interface Corridor {
  origin: string;
  destination: string;
  railMiles: number;
  railDays: number;
  truckDays: number;
  originCoords: [number, number];
  destinationCoords: [number, number];
}

export const CORRIDORS: Corridor[] = [
  { origin: "Los Angeles, CA", destination: "Chicago, IL", railMiles: 2100, railDays: 3, truckDays: 3, originCoords: [34.0522, -118.2437], destinationCoords: [41.8781, -87.6298] },
  { origin: "Los Angeles, CA", destination: "Dallas, TX", railMiles: 1500, railDays: 2, truckDays: 2.5, originCoords: [34.0522, -118.2437], destinationCoords: [32.7767, -96.797] },
  { origin: "New York, NY", destination: "Chicago, IL", railMiles: 900, railDays: 2, truckDays: 1.5, originCoords: [40.7128, -74.006], destinationCoords: [41.8781, -87.6298] },
  { origin: "Chicago, IL", destination: "Houston, TX", railMiles: 1100, railDays: 2, truckDays: 2, originCoords: [41.8781, -87.6298], destinationCoords: [29.7604, -95.3698] },
  { origin: "Seattle, WA", destination: "Los Angeles, CA", railMiles: 1100, railDays: 2, truckDays: 2, originCoords: [47.6062, -122.3321], destinationCoords: [34.0522, -118.2437] },
  { origin: "Atlanta, GA", destination: "New York, NY", railMiles: 900, railDays: 2, truckDays: 1.5, originCoords: [33.749, -84.388], destinationCoords: [40.7128, -74.006] },
  { origin: "Dallas, TX", destination: "Chicago, IL", railMiles: 1000, railDays: 2, truckDays: 1.5, originCoords: [32.7767, -96.797], destinationCoords: [41.8781, -87.6298] },
  { origin: "Denver, CO", destination: "Kansas City, MO", railMiles: 600, railDays: 1.5, truckDays: 1, originCoords: [39.7392, -104.9903], destinationCoords: [39.0997, -94.5786] },
];

export const CITY_COORDS: Record<string, [number, number]> = {
  "Los Angeles, CA": [34.0522, -118.2437],
  "Chicago, IL": [41.8781, -87.6298],
  "Dallas, TX": [32.7767, -96.797],
  "New York, NY": [40.7128, -74.006],
  "Houston, TX": [29.7604, -95.3698],
  "Seattle, WA": [47.6062, -122.3321],
  "Atlanta, GA": [33.749, -84.388],
  "Denver, CO": [39.7392, -104.9903],
  "Kansas City, MO": [39.0997, -94.5786],
};

export const CARGO_TYPES = [
  "Electronics",
  "Bulk Grain",
  "Refrigerated Goods",
  "Auto Parts",
  "Steel & Metals",
  "Lumber",
  "Chemicals",
  "Consumer Goods",
];

// Pricing constants
const TRUCK_RATE = 0.15; // $ per ton per mile
const RAIL_RATE = 0.11;  // $ per ton per mile
const RAIL_DRAYAGE = 200; // first/last mile surcharge
const TRUCK_CO2 = 161;   // grams per ton-mile
const RAIL_CO2 = 35;     // grams per ton-mile

function haversineDistance(a: [number, number], b: [number, number]): number {
  const R = 3958.8; // miles
  const dLat = ((b[0] - a[0]) * Math.PI) / 180;
  const dLon = ((b[1] - a[1]) * Math.PI) / 180;
  const lat1 = (a[0] * Math.PI) / 180;
  const lat2 = (b[0] * Math.PI) / 180;
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.asin(Math.sqrt(x));
}

export interface QuoteResult {
  railCost: number;
  truckCost: number;
  railDays: number;
  truckDays: number;
  railCO2: number;
  truckCO2: number;
  miles: number;
  costSavings: number;
  co2Savings: number;
  co2SavingsPct: number;
  costSavingsPct: number;
  originCoords: [number, number];
  destinationCoords: [number, number];
  railEta: string;
  truckEta: string;
}

export function calculateQuote(
  origin: string,
  destination: string,
  weightTons: number,
  loadDate: string,
): QuoteResult {
  const corridor = CORRIDORS.find(
    (c) =>
      (c.origin === origin && c.destination === destination) ||
      (c.origin === destination && c.destination === origin)
  ) ?? null;

  let miles: number;
  let railDays: number;
  let truckDays: number;
  const originCoords = CITY_COORDS[origin];
  const destinationCoords = CITY_COORDS[destination];

  if (corridor) {
    miles = corridor.railMiles;
    railDays = corridor.railDays;
    truckDays = corridor.truckDays;
  } else {
    miles = Math.round(haversineDistance(originCoords, destinationCoords) * 1.25);
    railDays = Math.max(1, Math.round((miles / 700) * 10) / 10);
    truckDays = Math.max(0.5, Math.round((miles / 550) * 10) / 10);
  }

  const railCost = Math.round(RAIL_RATE * miles * weightTons + RAIL_DRAYAGE);
  const truckCost = Math.round(TRUCK_RATE * miles * weightTons);
  const railCO2 = Math.round((RAIL_CO2 * miles * weightTons) / 1000);
  const truckCO2 = Math.round((TRUCK_CO2 * miles * weightTons) / 1000);
  const costSavings = truckCost - railCost;
  const costSavingsPct = Math.round((costSavings / truckCost) * 100);
  const co2Savings = truckCO2 - railCO2;
  const co2SavingsPct = Math.round((co2Savings / truckCO2) * 100);

  const fmt = (date: Date) =>
    date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  const base = new Date(loadDate);
  const railArrival = new Date(base);
  railArrival.setDate(base.getDate() + Math.ceil(railDays));
  const truckArrival = new Date(base);
  truckArrival.setDate(base.getDate() + Math.ceil(truckDays));

  return {
    railCost, truckCost, railDays, truckDays,
    railCO2, truckCO2, miles, costSavings, co2Savings,
    co2SavingsPct, costSavingsPct, originCoords, destinationCoords,
    railEta: fmt(railArrival),
    truckEta: fmt(truckArrival),
  };
}
