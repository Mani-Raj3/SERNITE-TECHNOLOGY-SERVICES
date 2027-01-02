import { Router } from "express";
import {
  getMe,
  loginUser,
  logoutUser,
  registerUser
} from "../controllers/authController.js";
import { googleLogin } from "../controllers/googleAuthController.js";
import { loginRateLimiter, registerRateLimiter } from "../middleware/authLimiter.js";
import { protect } from "../middleware/auth.js";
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

router.post("/google", loginRateLimiter, googleLogin);

router.get("/me", protect, getMe);

router.post("/logout", protect, logoutUser);

export default router;
