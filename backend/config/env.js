import "dotenv/config";

const requiredKeys = ["MONGODB_URI", "CLIENT_URL"];
const missingKeys = requiredKeys.filter((key) => !process.env[key]?.trim());

if (missingKeys.length > 0) {
  throw new Error(
    `Missing required environment variable(s): ${missingKeys.join(", ")}. ` +
      "Copy backend/.env.example to backend/.env and set the values."
  );
}

const port = Number(process.env.PORT) || 8000;
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be a valid integer between 1 and 65535.");
}

export const env = {
  port,
  clientUrl: process.env.CLIENT_URL.trim(),
  mongodbUri: process.env.MONGODB_URI.trim(),
  nodeEnv: process.env.NODE_ENV || "development",
  // Used only when MONGODB_URI does not specify a database name.
  defaultDbName: process.env.MONGODB_DB_NAME || "sernite"
};
