const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: "queueDB" });
    console.log("✅ Queue Service: MongoDB connected → queueDB");
  } catch (err) {
    console.error("❌ Queue Service DB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
