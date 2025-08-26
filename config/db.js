import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "hotel-managment",
    });
    console.log("Database Connected");
  } catch (error) {
    console.log("Database Connecetion error:", error.message);
    process.exit(1);
  }
};

export default connectDB;
