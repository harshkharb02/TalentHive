import mongoose from "mongoose";

let connecting;
export default async function dbConnection() {
  if (mongoose.connection.readyState === 1) return;
  if (!process.env.DB_URL) throw new Error("Database configuration missing");
  if (!connecting) {
    connecting = mongoose.connect(process.env.DB_URL, {
      dbName: "Job_Portal", maxPoolSize: 5, serverSelectionTimeoutMS: 8000
    }).finally(() => { connecting = undefined; });
  }
  return connecting;
}
