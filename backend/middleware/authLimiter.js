import { rateLimit } from "express-rate-limit";

// Dedicated limiter for public account registration.
export const registerRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
      success: false,
      message: "Too many registration attempts. Please try again later."
    });
  }
});

export default registerRateLimiter;
