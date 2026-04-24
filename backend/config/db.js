const mongoose = require("mongoose");
require("dotenv").config({ path: "../../.env" });

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/police-chain";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGO_URI);
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    throw error;
  }
};

module.exports = connectDB;
