import { Router } from "express";
import { MOCK_SHIPMENTS } from "../data/shipments";

export const shipmentsRouter = Router();

shipmentsRouter.get("/", (_req, res) => {
  res.json(MOCK_SHIPMENTS);
});

shipmentsRouter.get("/:id", (req, res) => {
  const shipment = MOCK_SHIPMENTS.find((s) => s.id === req.params.id);
  if (!shipment) {
    res.status(404).json({ error: `Shipment ${req.params.id} not found` });
    return;
  }
  res.json(shipment);
});
