import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { ApiError } from "./utils/ApiError.js";

// --- Import Routers ---
import signalRouter from "./routes/signal.routes.js";
import telegramRouter from "./routes/telegram.routes.js";
import statusRouter from "./routes/status.routes.js";
import logRouter from "./routes/log.routes.js";
import settingsRouter from "./routes/settings.routes.js"; // 1. Import settings router

const app = express();

// --- CORS Setup ---
const allowedOrigins = (process.env.CORS_ORIGIN || "")
  .split(",")
  .map((o) => o.trim().replace(/\/$/, "").toLowerCase())
  .filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);
      const clean = origin.replace(/\/$/, "").toLowerCase();
      if (allowedOrigins.includes(clean)) return callback(null, true);
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

// --- Core Middleware ---
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(express.static("public"));
app.use(cookieParser());

// --- Routes ---
app.get("/", (req, res) => {
  res.send("✅ Forex Signal Bot Backend Running Successfully");
});

app.use("/api/v1/signals", signalRouter);
app.use("/api/v1/telegram", telegramRouter);
app.use("/api/v1/system-status", statusRouter);
app.use("/api/v1/logs", logRouter);
app.use("/api/v1/settings", settingsRouter); // 2. Use settings router

// --- Global Error Handler ---
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    errors: err.errors || [],
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
});

export { app };