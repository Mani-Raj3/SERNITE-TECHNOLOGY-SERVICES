import { Router } from "express";
import { createContactEnquiry } from "../controllers/contactController.js";
import { publicRateLimiter } from "../middleware/rateLimiter.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { contactValidationRules } from "../validators/contactValidator.js";

const router = Router();

router.post("/", publicRateLimiter, contactValidationRules, validateRequest, createContactEnquiry);

export default router;
