
import "dotenv/config";

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";

const app = express();

// 1. Security middleware
app.use(helmet());

// 2. CORS configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

// 3. Parse JSON requests
app.use(express.json({ limit: "10mb" }));

// 4. Parse URL-encoded form data
app.use(express.urlencoded({ extended: true }));

// 5. Read cookies
app.use(cookieParser());

// 6. Welcome API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Sernite Technology Services API",
  });
});

// 7. Backend health-check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Sernite Backend is running successfully!",
    environment: process.env.NODE_ENV,
  });
});

// 8. Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

// 9. Global error handler
app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

export default app;
