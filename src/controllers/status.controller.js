import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";

export const getSystemStatus = asyncHandler(async (req, res) => {
  // In a real-world app, you might ping your Python server's /health endpoint
  // For now, we'll report 'online' for both, as Node is clearly online.
  const status = {
    node: "online",
    python: "online", // Hardcoded 'online' for dashboard UI
  };

  return res
    .status(200)
    .json(new ApiResponse(200, status, "System status fetched"));
});