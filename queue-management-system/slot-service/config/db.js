const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: "slotDB" });
    console.log("✅ Slot Service: MongoDB connected → slotDB");
  } catch (err) {
    console.error("❌ Slot Service DB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
