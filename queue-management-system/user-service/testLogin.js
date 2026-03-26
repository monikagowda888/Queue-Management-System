require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");
const bcrypt = require("bcryptjs");

async function testLogin() {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: "userDB" });
    
    console.log("\n🔐 Testing Login Functionality\n");

    const testCreds = [
      { email: "john@example.com", password: "password123" },
      { email: "admin@example.com", password: "admin123" },
    ];

    for (const cred of testCreds) {
      console.log(`Testing: ${cred.email}`);
      
      const user = await User.findOne({ email: cred.email }).select("+password");
      
      if (!user) {
        console.log(`  ❌ User not found\n`);
        continue;
      }

      const passwordMatch = await user.comparePassword(cred.password);
      
      if (passwordMatch) {
        console.log(`  ✅ Password matches! Login successful`);
        console.log(`  📧 Email: ${user.email}`);
        console.log(`  👤 Name: ${user.name}`);
        console.log(`  👮 Role: ${user.role}\n`);
      } else {
        console.log(`  ❌ Password does NOT match\n`);
      }
    }

    console.log("\n✅ Credentials for Login:\n");
    console.log("Email: john@example.com");
    console.log("Password: password123");
    console.log("\nOR\n");
    console.log("Email: admin@example.com");
    console.log("Password: admin123\n");

    process.exit(0);
  } catch (err) {
    console.error("❌ Error:", err.message);
    process.exit(1);
  }
}

testLogin();
