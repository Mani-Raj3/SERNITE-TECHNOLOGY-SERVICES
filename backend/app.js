import "dotenv/config";

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";

import { env } from "./config/env.js";
import { getDatabaseState } from "./config/db.js";
import apiRoutes from "./routes/index.js";
import { AppError } from "./utils/AppError.js";

const app = express();

// 1. Security middleware
app.use(helmet());

// 2. CORS configuration
app.use(
  cors({
    origin: env.clientUrl,
    credentials: true
  })
);

// 3. Parse JSON requests
app.use(express.json({ limit: "1mb" }));

// 4. Parse URL-encoded form data
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

// 5. Read cookies
app.use(cookieParser());

// 6. Welcome API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Sernite Technology Services API"
  });
});

// 7. Backend health-check API
app.get("/api/health", (req, res) => {
  const database = getDatabaseState();
  const isHealthy = database === "connected";

  res.status(isHealthy ? 200 : 503).json({
    success: isHealthy,
    message: isHealthy
      ? "Sernite Backend is running successfully!"
      : "Sernite Backend is running, but the database is unavailable.",
    environment: env.nodeEnv,
    database
  });
});

// 8. API routes
app.use("/api", apiRoutes);

// 9. Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found"
  });
});

// 10. Centralized error handler
app.use((err, req, res, next) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.errors ? { errors: err.errors } : {})
    });
  }

  if (err.code === 11000) {
    const fields = Object.keys(err.keyPattern || {});
    return res.status(409).json({
      success: false,
      message: `Duplicate value for ${fields.join(", ") || "a unique field"}.`
    });
  }

  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors || {}).map((item) => ({
      field: item.path,
      message: item.message
    }));
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: `Invalid value for ${err.path}.`
    });
  }

  if (err.type === "entity.parse.failed" || (err instanceof SyntaxError && err.status === 400)) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON payload."
    });
  }

  if (err.type === "entity.too.large" || err.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({
      success: false,
      message: "Payload is too large. Resume files must be 5 MB or smaller."
    });
  }

  if (err.message === "INVALID_FILE_TYPE") {
    return res.status(400).json({
      success: false,
      message: "Resume must be a PDF, DOC, or DOCX file."
    });
  }

  if (err.code === "LIMIT_UNEXPECTED_FILE") {
    return res.status(400).json({
      success: false,
      message: "Only one resume file is allowed."
    });
  }

  console.error(err);

  return res.status(err.status || 500).json({
    success: false,
    message: env.nodeEnv === "production" ? "Internal Server Error" : err.message
  });
});

export default app;
