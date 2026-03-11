export interface MockShipment {
  id: string;
  origin: string;
  destination: string;
  cargo: string;
  weightTons: number;
  status: "Picked Up" | "At Rail Yard" | "In Transit" | "Arriving Today" | "Delivered";
  progressPct: number;
  currentLocation: string;
  currentCoords: [number, number];
  etaLabel: string;
  originCoords: [number, number];
  destinationCoords: [number, number];
  milestones: { label: string; done: boolean; active: boolean }[];
  lastUpdated: string;
}

export const MOCK_SHIPMENTS: MockShipment[] = [
  {
    id: "TRN-1042",
    origin: "Los Angeles, CA",
    destination: "Chicago, IL",
    cargo: "Electronics",
    weightTons: 12,
    status: "In Transit",
    progressPct: 60,
    currentLocation: "Albuquerque, NM",
    currentCoords: [35.0844, -106.6504],
    etaLabel: "1 day remaining",
    originCoords: [34.0522, -118.2437],
    destinationCoords: [41.8781, -87.6298],
    lastUpdated: "2 hours ago",
    milestones: [
      { label: "Picked Up", done: true, active: false },
      { label: "At Rail Yard", done: true, active: false },
      { label: "In Transit", done: false, active: true },
      { label: "Arriving", done: false, active: false },
      { label: "Delivered", done: false, active: false },
    ],
  },
  {
    id: "TRN-1039",
    origin: "Seattle, WA",
    destination: "Los Angeles, CA",
    cargo: "Refrigerated Produce",
    weightTons: 8,
    status: "At Rail Yard",
    progressPct: 20,
    currentLocation: "Portland, OR",
    currentCoords: [45.5152, -122.6784],
    etaLabel: "1.5 days remaining",
    originCoords: [47.6062, -122.3321],
    destinationCoords: [34.0522, -118.2437],
    lastUpdated: "45 min ago",
    milestones: [
      { label: "Picked Up", done: true, active: false },
      { label: "At Rail Yard", done: false, active: true },
      { label: "In Transit", done: false, active: false },
      { label: "Arriving", done: false, active: false },
      { label: "Delivered", done: false, active: false },
    ],
  },
  {
    id: "TRN-1051",
    origin: "Dallas, TX",
    destination: "Chicago, IL",
    cargo: "Auto Parts",
    weightTons: 20,
    status: "Arriving Today",
    progressPct: 90,
    currentLocation: "Springfield, IL",
    currentCoords: [39.7817, -89.6501],
    etaLabel: "4 hours remaining",
    originCoords: [32.7767, -96.797],
    destinationCoords: [41.8781, -87.6298],
    lastUpdated: "12 min ago",
    milestones: [
      { label: "Picked Up", done: true, active: false },
      { label: "At Rail Yard", done: true, active: false },
      { label: "In Transit", done: true, active: false },
      { label: "Arriving", done: false, active: true },
      { label: "Delivered", done: false, active: false },
    ],
  },
];
