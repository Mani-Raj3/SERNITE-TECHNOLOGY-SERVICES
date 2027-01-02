import { Router } from "express";
import { createQuoteRequest } from "../controllers/quoteController.js";
import { optionalAuth } from "../middleware/optionalAuth.js";
import { publicRateLimiter } from "../middleware/rateLimiter.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { quoteValidationRules } from "../validators/quoteValidator.js";

const router = Router();

router.post("/", publicRateLimiter, optionalAuth, quoteValidationRules, validateRequest, createQuoteRequest);

export default router;
