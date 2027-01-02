import { env } from "./config/env.js";
import { connectDB, disconnectDB } from "./config/db.js";
import syncUserIndexes from "./utils/syncUserIndexes.js";
import app from "./app.js";

async function startServer() {
  try {
    await connectDB();
    await syncUserIndexes();

    const server = app.listen(env.port, () => {
      console.log("----------------------------------");
      console.log("SERNITE BACKEND SERVER");
      console.log("----------------------------------");
      console.log(`Server running on port ${env.port}`);
      console.log(`Environment: ${env.nodeEnv}`);
      console.log(`URL: http://localhost:${env.port}`);
      console.log("----------------------------------");
    });

    const shutdown = async (signal) => {
      console.log(`\n${signal} received. Shutting down SERNITE backend...`);
      server.close(async () => {
        await disconnectDB().catch(() => {});
        process.exit(0);
      });
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    console.error(`Failed to start SERNITE backend: ${error.message}`);
    process.exit(1);
  }
}

startServer();
