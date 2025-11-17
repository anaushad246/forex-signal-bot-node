import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import TelegramBot from "node-telegram-bot-api";

const botToken = process.env.TELEGRAM_BOT_TOKEN;
const chatId = process.env.TELEGRAM_CHAT_ID;

if (!botToken) throw new Error("EFATAL: Telegram Bot Token not provided!");
if (!chatId) throw new Error("EFATAL: Telegram Chat ID not provided!");

const bot = new TelegramBot(botToken, { polling: false });

// ✅ Handles both simple messages and structured signals
export const sendTelegramMessage = asyncHandler(async (req, res) => {
  const { message, pair, signal, tp, sl } = req.body;

  // If Python sends structured signal
  if (pair && signal) {
    const signalMsg = `
💎 *Forex Signal Alert*
━━━━━━━━━━━━━━━
📊 Pair: ${pair}
📈 Signal: ${signal}
🎯 Take Profit: ${tp ?? "N/A"}
🛑 Stop Loss: ${sl ?? "N/A"}
━━━━━━━━━━━━━━━
`;

    await bot.sendMessage(chatId, signalMsg, { parse_mode: "Markdown" });

    return res
      .status(200)
      .json(new ApiResponse(200, { message: "Signal sent to Telegram" }));
  }

  // If plain message is sent
  if (!message) throw new ApiError(400, "Message is required");

  await bot.sendMessage(chatId, message);

  return res
    .status(200)
    .json(new ApiResponse(200, { message }, "Message sent to Telegram"));
});
