import "dotenv/config";

const requiredKeys = ["MONGODB_URI", "CLIENT_URL", "JWT_SECRET"];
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

const jwtSecret = process.env.JWT_SECRET.trim();
const placeholderPattern = /(your_|replace_with|change_me|changeme|^secret$|jwt_secret)/i;
if (jwtSecret.length < 32 || placeholderPattern.test(jwtSecret)) {
  throw new Error(
    "JWT_SECRET must be a unique secret of at least 32 characters and must not be a placeholder value."
  );
}

const jwtExpiresIn = process.env.JWT_EXPIRES_IN?.trim() || "1d";
if (!/^\d+(s|m|h|d)$/.test(jwtExpiresIn)) {
  throw new Error("JWT_EXPIRES_IN must be a positive duration such as 1d, 12h, or 3600s.");
}

export const env = {
  port,
  clientUrl: process.env.CLIENT_URL.trim(),
  mongodbUri: process.env.MONGODB_URI.trim(),
  jwtSecret,
  jwtExpiresIn,
  nodeEnv: process.env.NODE_ENV || "development",
  // Used only when MONGODB_URI does not specify a database name.
  defaultDbName: process.env.MONGODB_DB_NAME || "sernite"
};
