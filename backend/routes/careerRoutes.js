import { Router } from "express";
import { createCareerApplication } from "../controllers/careerController.js";
import { optionalAuth } from "../middleware/optionalAuth.js";
import { publicRateLimiter } from "../middleware/rateLimiter.js";
import { uploadResume } from "../middleware/upload.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { careerValidationRules } from "../validators/careerValidator.js";

const router = Router();

router.post(
  "/applications",
  publicRateLimiter,
  optionalAuth,
  uploadResume,
  careerValidationRules,
  validateRequest,
  createCareerApplication
);

export default router;
