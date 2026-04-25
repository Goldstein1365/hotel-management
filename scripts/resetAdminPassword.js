import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/User.js";

dotenv.config();

// New admin password - CHANGE THIS!
const NEW_ADMIN_PASSWORD = "admin123";
const ADMIN_EMAIL = "admin@hm.com";

const resetPassword = async () => {
  try {
    // Connect to MongoDB - use MONGO_URI from .env
    await mongoose.connect(
      process.env.MONGO_URI || "mongodb://localhost:27017/hotel-management"
    );
    console.log("✅ Connected to MongoDB");

    // Find admin user
    let admin = await User.findOne({ email: ADMIN_EMAIL });

    if (!admin) {
      console.log("⚠️  Admin user not found. Creating new admin user...");

      // Create new admin user
      admin = await User.create({
        name: "Admin",
        email: ADMIN_EMAIL,
        password: NEW_ADMIN_PASSWORD,
        role: "admin",
      });

      console.log("✅ Admin user created successfully!");
      console.log("\n📋 Login Credentials:");
      console.log("   Email:", ADMIN_EMAIL);
      console.log("   Password:", NEW_ADMIN_PASSWORD);
      console.log("\n⚠️  Remember to change this password after first login!");

      process.exit(0);
    }

    console.log(`✅ Found existing admin: ${admin.name} (${admin.email})`);
    console.log("🔄 Resetting password...");

    // Update password directly (bypass the pre-save hook by setting password directly)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(NEW_ADMIN_PASSWORD, salt);

    admin.password = hashedPassword;
    await admin.save({ validateBeforeSave: false });

    console.log("✅ Password reset successfully!");
    console.log("\n📋 Login Credentials:");
    console.log("   Email:", ADMIN_EMAIL);
    console.log("   Password:", NEW_ADMIN_PASSWORD);
    console.log("\n⚠️  Remember to change this password after first login!");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
};

resetPassword();
