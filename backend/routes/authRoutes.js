import { Router } from "express";
import { registerUser } from "../controllers/authController.js";
import { registerRateLimiter } from "../middleware/authLimiter.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { registerValidationRules } from "../validators/authValidator.js";

const router = Router();

router.post(
  "/register",
  registerRateLimiter,
  registerValidationRules,
  validateRequest,
  registerUser
);

export default router;
