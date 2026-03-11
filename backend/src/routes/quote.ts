import { Router, Request, Response } from "express";
import { calculateQuote } from "../data/corridors";

export const quoteRouter = Router();

quoteRouter.post("/", (req: Request, res: Response) => {
  const { origin, destination, weightTons, loadDate } = req.body;

  if (!origin || !destination || !weightTons || !loadDate) {
    res.status(400).json({ error: "origin, destination, weightTons, and loadDate are required" });
    return;
  }

  if (origin === destination) {
    res.status(400).json({ error: "Origin and destination must be different" });
    return;
  }

  try {
    const result = calculateQuote(origin, destination, weightTons, loadDate);
    res.json(result);
  } catch (err) {
    console.error("Quote calculation error:", err);
    res.status(500).json({ error: "Failed to calculate quote" });
  }
});
