const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const caseRoutes = require("./routes/caseRoutes");
const authRoutes = require("./routes/authRoutes");
require("dotenv").config({ path: "../.env" });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/cases", caseRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Connect to MongoDB and start server
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`🚀 Police-Chain Backend running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error.message);
    // Start without DB for demo purposes
    app.listen(PORT, () => {
      console.log(`⚠️ Server running WITHOUT database on http://localhost:${PORT}`);
    });
  }
};

startServer();
