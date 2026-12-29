// Isolated test-only harness for Postman role-authorization checks.
// NOT imported by backend/server.js or backend/app.js and NOT part of production routes.
// Run explicitly: node backend/postman/auth-role-harness.mjs (listens on port 8011).
import path from "node:path";
import { pathToFileURL } from "node:url";

import dotenv from "dotenv";
import express from "express";
import cookieParser from "cookie-parser";

dotenv.config({ path: new URL("../.env", import.meta.url), quiet: true });

import { authorize, protect } from "../middleware/auth.js";
import { AppError } from "../utils/AppError.js";
import { connectDB } from "../config/db.js";

const isDirectRun =
  Boolean(process.argv[1]) &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

export const createRoleHarness = () => {
  const app = express();
  app.use(cookieParser());

  app.get("/health", (req, res) => {
    res.status(200).json({ success: true, message: "Role harness is running" });
  });

  app.get("/admin-only", protect, authorize("admin"), (req, res) => {
    res.status(200).json({
      success: true,
      message: "Admin access granted",
      user: req.user
    });
  });

  app.get("/editor-or-admin", protect, authorize("editor", "admin"), (req, res) => {
    res.status(200).json({
      success: true,
      message: "Editor or admin access granted",
      user: req.user
    });
  });

  app.get("/req-user-keys", protect, (req, res) => {
    res.status(200).json({ success: true, keys: Object.keys(req.user).sort() });
  });

  app.use((req, res) => {
    res.status(404).json({ success: false, message: "Harness route not found" });
  });

  app.use((err, req, res, next) => {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({
        success: false,
        message: err.message
      });
    }
    console.error(err);
    return res.status(err.status || 500).json({
      success: false,
      message: err.message || "Internal Server Error"
    });
  });

  return app;
};

if (isDirectRun) {
  const port = Number(process.env.ROLE_HARNESS_PORT) || 8011;
  await connectDB();
  createRoleHarness().listen(port, () => {
    console.log(`SERNITE role authorization test harness on port ${port}`);
    console.log("Test-only app; not part of the production server.");
  });
}
