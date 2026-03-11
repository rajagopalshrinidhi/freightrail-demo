import axios from "axios";
import type { QuoteResult } from "@/types";

const BACKEND_URL = "http://localhost:3001";

export async function fetchCities(): Promise<{ cities: string[]; coords: Record<string, [number, number]> }> {
  const response = await axios.get(`${BACKEND_URL}/api/corridors/cities`);
  return response.data;
}

export async function fetchCargoTypes(): Promise<string[]> {
  const response = await axios.get(`${BACKEND_URL}/api/corridors/cargo-types`);
  return response.data;
}

export async function fetchQuote(origin: string, destination: string, weightTons: number, loadDate: string): Promise<QuoteResult> {
  const response = await axios.post(`${BACKEND_URL}/api/quote`, { origin, destination, weightTons, loadDate });
  return response.data;
}

export async function fetchShipments() {
  const response = await axios.get(`${BACKEND_URL}/api/shipments`);
  return response.data;
}

export async function fetchShipment(id: string) {
  const response = await axios.get(`${BACKEND_URL}/api/shipments/${id}`);
  return response.data;
}

export async function getQuoteRecommendation(
  origin: string,
  destination: string,
  weightTons: number,
  cargoType: string,
  railCost: number,
  truckCost: number,
  railDays: number,
  truckDays: number,
  railCO2: number,
  truckCO2: number,
): Promise<string> {
  const response = await axios.post(`${BACKEND_URL}/api/claude/quote`, {
    origin, destination, weightTons, cargoType,
    railCost, truckCost, railDays, truckDays, railCO2, truckCO2,
  });
  return response.data.recommendation as string;
}
