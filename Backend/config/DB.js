import mongoose from "mongoose";
import "dotenv/config";

let DB_URL = process.env.MONGOURI;

export default async function DB() {
  try {
    await mongoose.connect(DB_URL);
    console.log("Database connected successfully");
  } catch (error) {
    console.error("Database connection failed:", error);
  }
}
  