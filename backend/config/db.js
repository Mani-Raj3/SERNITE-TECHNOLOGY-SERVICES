import mongoose from "mongoose";
import { env } from "./env.js";

let connectionState = "disconnected";

export const getDatabaseState = () =>
  mongoose.connection.readyState === 1 && connectionState === "connected"
    ? "connected"
    : connectionState;

export async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const options = {
    serverSelectionTimeoutMS: 10000
  };

  // Avoid writing to MongoDB's default "test" database when the URI has no path.
  try {
    const parsed = new URL(env.mongodbUri);
    if (!parsed.pathname || parsed.pathname === "/") {
      options.dbName = env.defaultDbName;
    }
  } catch {
    // Mongoose will report an invalid URI error on connect().
  }

  mongoose.connection.on("connected", () => {
    connectionState = "connected";
    console.log(`MongoDB connected: ${mongoose.connection.name}`);
  });

  mongoose.connection.on("disconnected", () => {
    connectionState = "disconnected";
    console.warn("MongoDB disconnected");
  });

  mongoose.connection.on("error", (error) => {
    connectionState = "error";
    console.error(`MongoDB connection error: ${error.message}`);
  });

  await mongoose.connect(env.mongodbUri, options);
  return mongoose.connection;
}

export async function disconnectDB() {
  await mongoose.disconnect();
  connectionState = "disconnected";
}
