import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";

export const getAllLogs = asyncHandler(async (req, res) => {
  // --- MOCK DATA ---
  // A real implementation would fetch these from a 'Logs' collection in MongoDB.
  const mockLogs = [
    {
      _id: "67f89ab123",
      timestamp: new Date(Date.now() - 60000 * 1), // 1 min ago
      level: "SUCCESS",
      source: "PYTHON",
      message: "Signal for XAUUSD found and sent to Node.js",
    },
    {
      _id: "67f89ab456",
      timestamp: new Date(Date.now() - 60000 * 2), // 2 mins ago
      level: "INFO",
      source: "NODE",
      message: "Signal for XAUUSD received from Python",
    },
    {
      _id: "67f89ab789",
      timestamp: new Date(Date.now() - 60000 * 3), // 3 mins ago
      level: "SUCCESS",
      source: "TELEGRAM",
      message: "Signal for XAUUSD broadcasted to Telegram",
    },
    {
      _id: "67f89ab987",
      timestamp: new Date(Date.now() - 60000 * 5), // 5 mins ago
      level: "WARN",
      source: "PYTHON",
      message: "No valid setup found for EURUSD on M15",
    },
    {
      _id: "67f89ab654",
      timestamp: new Date(Date.now() - 60000 * 10), // 10 mins ago
      level: "ERROR",
      source: "NODE",
      message: "Failed to connect to MongoDB. Retrying...",
    },
  ];

  return res
    .status(200)
    .json(new ApiResponse(200, mockLogs, "Logs fetched (mock data)"));
});