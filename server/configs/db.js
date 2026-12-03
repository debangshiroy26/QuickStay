import mongoose from "mongoose";

const connectDB = async () => {
  try {
    if (mongoose.connection.readyState >= 1) return;

    mongoose.connection.on("connected", () =>
      console.log("Database Connected"),
    );

    const baseUri = process.env.MONGODB_URI.replace(/\/$/, "");
    await mongoose.connect(`${baseUri}/QuickStay`);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
};

export default connectDB;
