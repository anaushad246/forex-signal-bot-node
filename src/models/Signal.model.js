// src/models/Signal.model.js (Upgraded Schema)
import mongoose from "mongoose";

const signalSchema = new mongoose.Schema(
  {
    // --- Core Signal (from Python) ---
    pair: { type: String, required: true }, // XAUUSD
    type: { type: String, required: true, enum: ["BUY", "SELL"] }, // BUY
    entry: { type: Number, required: true }, // 4135.56
    sl: { type: Number, required: true }, // 4146.08
    tp: { type: Number, required: true }, // 4114.50

    // --- Strategy & Analytics (NEW) ---
    strategy: { type: String, default: "fibo_trend" }, // "ema_cross", "rsi_divergence"
    reason: { type: String }, // "fibo_rejection", "trend_break"
    atr: { type: Number }, // 7.017
    timeframe: { type: String, default: "M15" },

    // --- Performance Tracking (NEW) ---
    status: { 
      type: String, 
      default: "ACTIVE", 
      enum: ["ACTIVE", "TP_HIT", "SL_HIT", "CLOSED_MANUAL"] 
    },
    closedAt: { type: Date }, // Time the trade was closed
    pipsGained: { type: Number, default: 0 }, // Profit/Loss in pips
  },
  { timestamps: true } // "createdAt" is automatic
);

export const Signal = mongoose.model("Signal", signalSchema);