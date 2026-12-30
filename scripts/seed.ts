import dotenv from "dotenv";
import path from "path";
import mongoose from "mongoose";
import { connectDB } from "../src/lib/db";
import { runSeed } from "../src/data/seed-runner";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });
dotenv.config({ path: path.resolve(process.cwd(), ".env") });

async function main() {
  console.log("Connecting to MongoDB...");
  await connectDB();
  const result = await runSeed();
  console.log("Seed completed successfully:", result);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
