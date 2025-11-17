import express from "express";
import { getSystemStatus } from "../controllers/status.controller.js";

const router = express.Router();

// Fetch system status
router.get("/", getSystemStatus);

export default router;