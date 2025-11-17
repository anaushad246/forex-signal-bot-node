import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema({
  // Use a fixed _id to ensure only one document can be created
  _id: {
    type: String,
    default: "global_settings",
  },
  trackedPairs: {
    type: [String],
    default: ["XAUUSD", "EURUSD", "GBPUSD"],
  },
  atrMultiplier: {
    type: Number,
    default: 2.5,
  },
  schedulerInterval: {
    type: String,
    default: "15m",
    enum: ["15m", "30m", "1h", "4h"],
  },
  telegramToken: {
    type: String,
    default: "",
  },
  telegramGroupId: {
    type: String,
    default: "",
  },
}, { timestamps: true });

export const Settings = mongoose.model("Settings", settingsSchema);