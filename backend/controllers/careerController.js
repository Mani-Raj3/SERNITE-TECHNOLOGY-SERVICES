import fs from "node:fs/promises";
import path from "node:path";
import CareerApplication from "../models/CareerApplication.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createCareerApplication = asyncHandler(async (req, res) => {
  const { name, email, phone, role, portfolio, message } = req.body;

  const resume = req.file
    ? {
        originalName: req.file.originalname,
        storedName: req.file.filename,
        mimeType: req.file.mimetype,
        size: req.file.size,
        path: path.join("uploads", req.file.filename).split(path.sep).join("/")
      }
    : null;

  let application;
  try {
    application = await CareerApplication.create({
      user: req.user?.id || null,
      name,
      email,
      phone: phone || "",
      role,
      portfolio: portfolio || "",
      message,
      resume
    });
  } catch (error) {
    // Remove the uploaded file if saving the application fails.
    if (req.file) {
      await fs.unlink(req.file.path).catch(() => {});
    }
    throw error;
  }

  res.status(201).json({
    success: true,
    message: "Your application has been received. Thank you for your interest in SERNITE.",
    data: {
      id: application._id,
      role: application.role,
      status: application.status,
      resumeUploaded: Boolean(application.resume),
      createdAt: application.createdAt
    }
  });
});

export default createCareerApplication;
