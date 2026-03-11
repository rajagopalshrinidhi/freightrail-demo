import { Router, Request, Response } from "express";
import axios from "axios";

export const claudeRouter = Router();

const CLAUDE_API_URL = "https://api.anthropic.com/v1/messages";
const CLAUDE_MODEL = "claude-sonnet-4-5";

interface QuoteRequest {
  origin: string;
  destination: string;
  weightTons: number;
  cargoType: string;
  railCost: number;
  truckCost: number;
  railDays: number;
  truckDays: number;
  railCO2: number;
  truckCO2: number;
}

claudeRouter.post("/quote", async (req: Request, res: Response) => {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: "ANTHROPIC_API_KEY not configured" });
    return;
  }

  const {
    origin, destination, weightTons, cargoType,
    railCost, truckCost, railDays, truckDays, railCO2, truckCO2,
  }: QuoteRequest = req.body;

  const prompt = `You are a freight logistics advisor for Freightrail, a company that helps businesses switch from truck to rail shipping.

A customer wants to ship ${weightTons} tons of ${cargoType} from ${origin} to ${destination}.

Rail quote: $${railCost.toLocaleString()}, ${railDays} days, ${railCO2} kg CO2
Truck quote: $${truckCost.toLocaleString()}, ${truckDays} days, ${truckCO2} kg CO2

Write a 2-3 sentence recommendation explaining why rail is (or isn't) the better choice for this specific shipment. Be specific, mention the actual numbers, and keep it conversational and confident.`;

  try {
    const response = await axios.post(
      CLAUDE_API_URL,
      {
        model: CLAUDE_MODEL,
        max_tokens: 256,
        messages: [{ role: "user", content: prompt }],
      },
      {
        headers: {
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
          "content-type": "application/json",
        },
      }
    );

    const text = response.data.content[0].text as string;
    res.json({ recommendation: text });
  } catch (err) {
    console.error("Claude API error:", err);
    res.status(502).json({ error: "Failed to fetch recommendation from Claude" });
  }
});
