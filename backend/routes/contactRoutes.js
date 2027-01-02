import { Router } from "express";
import { createContactEnquiry } from "../controllers/contactController.js";
import { optionalAuth } from "../middleware/optionalAuth.js";
import { publicRateLimiter } from "../middleware/rateLimiter.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { contactValidationRules } from "../validators/contactValidator.js";

const router = Router();

router.post("/", publicRateLimiter, optionalAuth, contactValidationRules, validateRequest, createContactEnquiry);

export default router;
