import express from "express";
import { getAllLogs } from "../controllers/log.controller.js";

const router = express.Router();

// Fetch all logs
router.get("/", getAllLogs);

export default router;