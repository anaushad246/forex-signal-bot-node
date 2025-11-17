import 'dotenv/config'; // ✅ LOAD ENV VARS FIRST
// import dotenv from "dotenv"; // <-- No longer needed
// dotenv.config({ path: "./.env" }); // <-- No longer needed

import { app } from "./app.js";
import { connectDB } from "./db/index.js";

const PORT = process.env.PORT || 5000;

// Connect Database and Start Server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
});
