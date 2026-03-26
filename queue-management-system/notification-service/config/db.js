const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: "notificationDB" });
    console.log("✅ Notification Service: MongoDB connected → notificationDB");
  } catch (err) {
    console.error("❌ Notification Service DB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
