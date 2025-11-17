// src/controllers/signal.controller.js (Upgraded)

import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Signal } from "../models/signal.model.js";
import TelegramBot from "node-telegram-bot-api";

const botToken = process.env.TELEGRAM_BOT_TOKEN;
const chatId = process.env.TELEGRAM_CHAT_ID;

if (!botToken) throw new Error("EFATAL: Telegram Bot Token not provided!");
if (!chatId) throw new Error("EFATAL: Telegram Chat ID not provided!");

const bot = new TelegramBot(botToken, { polling: false });

export const addSignal = asyncHandler(async (req, res) => {
  // --- UPGRADED: Destructure all new fields ---
  const { 
    pair, type, entry, sl, tp, 
    strategy, reason, atr, timeframe 
  } = req.body;

  if (!pair || !type || !entry)
    throw new ApiError(400, "pair, type, and entry are required");

  // 1. Save the new signal (with all fields) to MongoDB
  const newSignal = await Signal.create({ 
    pair, type, entry, sl, tp, 
    strategy, reason, atr, timeframe 
  });
  
  if (!newSignal) {
    throw new ApiError(500, "Failed to save the signal in the database");
  }

  // --- UPGRADED: Broadcast message now includes the reason ---
  try {
    const signalMsg = `
💎 *Forex Signal Alert*
━━━━━━━━━━━━━━━
📊 Pair: ${newSignal.pair}
📈 Signal: ${newSignal.type}
🎯 Entry: ${newSignal.entry}
🎯 Take Profit: ${newSignal.tp ?? "N/A"}
🛑 Stop Loss: ${newSignal.sl ?? "N/A"}
💡 Reason: *${newSignal.reason ?? "N/A"}*
⏱️ Timeframe: ${newSignal.timeframe ?? "M15"}
━━━━━━━━━━━━━━━
`;
    // Send the formatted message
    await bot.sendMessage(chatId, signalMsg, { parse_mode: "Markdown" });
  } catch (telegramError) {
    console.error("❌ Failed to send signal to Telegram:", telegramError.message);
  }
  // --- END UPGRADE ---

  // 3. Return a success response to the Python backend
  return res
    .status(201)
    .json(new ApiResponse(201, newSignal, "Signal saved and broadcasted"));
});

export const getAllSignals = asyncHandler(async (req, res) => {
  const signals = await Signal.find().sort({ createdAt: -1 });
  return res
    .status(200)
    .json(new ApiResponse(200, signals, "All signals fetched"));
});

// Add this to src/controllers/signal.controller.js

export const getLatestSignals = asyncHandler(async (req, res) => {
  // This MongoDB aggregation pipeline finds the most recent signal for each pair.
  const latestSignals = await Signal.aggregate([
    {
      $sort: { createdAt: -1 }, // Sort signals, newest first
    },
    {
      $group: {
        _id: "$pair", // Group them by the 'pair'
        latestSignal: { $first: "$$ROOT" }, // Get the first document in each group
      },
    },
    {
      $replaceRoot: { newRoot: "$latestSignal" }, // Make the output a clean list
    },
    {
      $sort: { createdAt: -1 }, // Sort the final list
    }
  ]);

  if (!latestSignals) {
    throw new ApiError(404, "No latest signals found");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        latestSignals,
        "Latest signals per pair fetched"
      )
    );
});