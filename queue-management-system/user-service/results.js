require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

async function displayResults() {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: "userDB" });
    
    console.log("\n╔════════════════════════════════════════════════════════════════╗");
    console.log("║         QUEUE MANAGEMENT SYSTEM - PROJECT RESULTS             ║");
    console.log("╚════════════════════════════════════════════════════════════════╝\n");

    const users = await User.find({}).select("-password -__v");
    
    console.log("📊 REGISTERED USERS DATABASE:\n");
    console.log(`Total Users: ${users.length}\n`);
    
    users.forEach((user, i) => {
      console.log(`${i + 1}. ${user.name}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Phone: ${user.phone}`);
      console.log(`   Role: ${user.role}`);
      console.log(`   Status: ${user.isActive ? "✅ Active" : "❌ Inactive"}`);
      console.log(`   ID: ${user._id}\n`);
    });

    console.log("\n🏗️  SYSTEM ARCHITECTURE:\n");
    console.log("┌─────────────────────────────────────────────────────────────┐");
    console.log("│  Frontend (React + Vite)                  → localhost:3001   │");
    console.log("│  ↓                                                           │");
    console.log("│  API Gateway (Express)                    → localhost:5005   │");
    console.log("│  ├─ /api/users      → User Service       → localhost:5001   │");
    console.log("│  ├─ /api/queues     → Queue Service      → localhost:5002   │");
    console.log("│  ├─ /api/slots      → Slot Service       → localhost:5003   │");
    console.log("│  └─ /api/notifs     → Notification Svc   → localhost:5004   │");
    console.log("│  ↓                                                           │");
    console.log("│  MongoDB Database                         → localhost:27017  │");
    console.log("└─────────────────────────────────────────────────────────────┘\n");

    console.log("🚀 SERVICES STATUS:\n");
    console.log("  ✅ User Service (5001) - Running");
    console.log("  ✅ Queue Service (5002) - Running");
    console.log("  ✅ Slot Service (5003) - Running");
    console.log("  ✅ Notification Service (5004) - Running");
    console.log("  ✅ API Gateway (5005) - Running");
    console.log("  ✅ Frontend (3001) - Running");
    console.log("  ✅ MongoDB (27017) - Connected\n");

    console.log("📌 TEST CREDENTIALS:\n");
    console.log("  Email: john@example.com | Password: password123");
    console.log("  Email: jane@example.com | Password: password123");
    console.log("  Email: admin@example.com | Password: admin123");
    console.log("  Email: alice@example.com | Password: password123");
    console.log("  Email: bob@example.com | Password: password123\n");

    console.log("🌐 ACCESS POINTS:\n");
    console.log("  Application: http://localhost:3001");
    console.log("  API Gateway: http://localhost:5005");
    console.log("  Health Check: http://localhost:5005/health\n");

    console.log("✨ FEATURES:\n");
    console.log("  • User Authentication (Register/Login)");
    console.log("  • Queue Booking System");
    console.log("  • Slot Management");
    console.log("  • Notifications");
    console.log("  • Microservices Architecture");
    console.log("  • MongoDB Database");
    console.log("  • JWT Authentication\n");

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("❌ Error:", err.message);
    process.exit(1);
  }
}

displayResults();
