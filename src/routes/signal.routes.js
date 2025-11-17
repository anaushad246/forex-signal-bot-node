import express from "express";
import { 
  addSignal, 
  getAllSignals, 
  getLatestSignals // 1. Import the new function
} from "../controllers/signal.controller.js";

const router = express.Router();

// Add a new trading signal (from Python or manual)
router.post("/add", addSignal);

// Fetch all stored signals
router.get("/", getAllSignals);

// Fetch the latest signal for each pair (for the dashboard)
router.get("/latest", getLatestSignals); // 2. Add the new route

export default router;