import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { claudeRouter } from "./routes/claude";
import { corridorsRouter } from "./routes/corridors";
import { quoteRouter } from "./routes/quote";
import { shipmentsRouter } from "./routes/shipments";

dotenv.config();

// Warn early if Claude key is missing
if (!process.env.ANTHROPIC_API_KEY) {
  console.warn("⚠️  ANTHROPIC_API_KEY not set — AI recommendations will return 500. Copy backend/.env.example to backend/.env and add your key.");
}

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "freightrail-backend",
    claudeConfigured: !!process.env.ANTHROPIC_API_KEY,
  });
});

app.use("/api/claude", claudeRouter);
app.use("/api/corridors", corridorsRouter);
app.use("/api/quote", quoteRouter);
app.use("/api/shipments", shipmentsRouter);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`🚂 Freightrail backend running on http://localhost:${PORT}`);
  console.log(`   GET  /health`);
  console.log(`   GET  /api/corridors`);
  console.log(`   GET  /api/corridors/cities`);
  console.log(`   GET  /api/corridors/cargo-types`);
  console.log(`   POST /api/quote`);
  console.log(`   GET  /api/shipments`);
  console.log(`   GET  /api/shipments/:id`);
  console.log(`   POST /api/claude/quote`);
});
