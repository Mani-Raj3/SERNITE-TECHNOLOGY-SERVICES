import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import multer from "multer";
import {
  MAX_RESUME_BYTES,
  RESUME_EXTENSIONS,
  RESUME_MIME_TYPES
} from "../config/constants.js";

const backendRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const resumeDir = path.join(backendRoot, "uploads");
fs.mkdirSync(resumeDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, resumeDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}-${crypto.randomUUID()}${ext}`);
  }
});

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();

  if (!RESUME_EXTENSIONS.includes(ext) || !RESUME_MIME_TYPES.includes(file.mimetype)) {
    cb(new Error("INVALID_FILE_TYPE"));
    return;
  }

  cb(null, true);
};

export const uploadResume = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_RESUME_BYTES,
    files: 1
  }
}).single("resume");

export default uploadResume;
