import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";
import { Settings } from "../models/Settings.model.js";

// This will find the settings, or create them if they don't exist
export const getSettings = asyncHandler(async (req, res) => {
  // findOneAndUpdate with "upsert: true" will find the doc, or create it if it's missing.
  // We use the fixed _id to ensure we always get the same document.
  const settings = await Settings.findOneAndUpdate(
    { _id: "global_settings" },
    { $setOnInsert: { _id: "global_settings" } }, // Only set this on creation
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  if (!settings) {
    throw new ApiError(500, "Failed to retrieve or create settings");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, settings, "Settings retrieved"));
});

// This will update the *one* settings document
export const updateSettings = asyncHandler(async (req, res) => {
  const settingsData = req.body;

  // Find the single settings document by its fixed ID and update it
  const updatedSettings = await Settings.findByIdAndUpdate(
    "global_settings",
    settingsData,
    { new: true, runValidators: true } // 'new: true' returns the updated doc
  );

  if (!updatedSettings) {
    throw new ApiError(500, "Failed to update settings");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, updatedSettings, "Settings updated successfully"));
});