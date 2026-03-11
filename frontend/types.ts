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
