import { Router } from "express";
import { CORRIDORS, CITY_COORDS, CARGO_TYPES } from "../data/corridors";

export const corridorsRouter = Router();

corridorsRouter.get("/", (_req, res) => {
  res.json(CORRIDORS);
});

corridorsRouter.get("/cities", (_req, res) => {
  res.json({
    cities: Object.keys(CITY_COORDS),
    coords: CITY_COORDS,
  });
});

corridorsRouter.get("/cargo-types", (_req, res) => {
  res.json(CARGO_TYPES);
});
