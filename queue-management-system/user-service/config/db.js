const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "userDB",
    });
    console.log("✅ User Service: MongoDB connected → userDB");
  } catch (err) {
    console.error("❌ User Service DB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
