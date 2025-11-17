import express from "express";
import { getSettings, updateSettings } from "../controllers/settings.controller.js";

const router = express.Router();

// Get the current settings
router.get("/", getSettings);

// Update the settings
router.post("/", updateSettings);

export default router;