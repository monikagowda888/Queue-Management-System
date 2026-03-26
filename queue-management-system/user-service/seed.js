require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

const seedUsers = [
  {
    name: "John Doe",
    email: "john@example.com",
    phone: "+91 98765 43210",
    password: "password123",
    role: "user",
  },
  {
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "+91 87654 32109",
    password: "password123",
    role: "user",
  },
  {
    name: "Admin User",
    email: "admin@example.com",
    phone: "+91 76543 21098",
    password: "admin123",
    role: "admin",
  },
  {
    name: "Alice Johnson",
    email: "alice@example.com",
    phone: "+91 65432 10987",
    password: "password123",
    role: "user",
  },
  {
    name: "Bob Wilson",
    email: "bob@example.com",
    phone: "+91 54321 09876",
    password: "password123",
    role: "user",
  },
];

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: "userDB" });
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  }
};

const seed = async () => {
  try {
    await connectDB();

    // Clear existing users
    await User.deleteMany({});
    console.log("🗑️  Cleared existing users");

    // Create seed users one by one to trigger pre-save hooks
    const createdUsers = [];
    for (const userData of seedUsers) {
      const user = await User.create(userData);
      createdUsers.push(user);
    }
    
    console.log(`✅ Created ${createdUsers.length} test users:`);

    createdUsers.forEach((user) => {
      console.log(`   📧 ${user.email} (password: password123)`);
    });

    console.log("\n🎉 Database seeded successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding error:", err.message);
    process.exit(1);
  }
};

seed();
