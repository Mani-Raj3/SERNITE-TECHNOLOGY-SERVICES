import { Router } from "express";
import { loginUser, registerUser } from "../controllers/authController.js";
import { loginRateLimiter, registerRateLimiter } from "../middleware/authLimiter.js";
import { validateRequest } from "../middleware/validateRequest.js";
import {
  loginValidationRules,
  registerValidationRules
} from "../validators/authValidator.js";

const router = Router();

router.post(
  "/register",
  registerRateLimiter,
  registerValidationRules,
  validateRequest,
  registerUser
);

router.post(
  "/login",
  loginRateLimiter,
  loginValidationRules,
  validateRequest,
  loginUser
);

export default router;
