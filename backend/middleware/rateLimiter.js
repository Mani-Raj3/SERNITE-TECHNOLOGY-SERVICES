import { rateLimit } from "express-rate-limit";

// Applied only to public form submissions to limit spam without affecting reads.
export const publicRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
      success: false,
      message: "Too many submissions. Please try again later."
    });
  }
});

export default publicRateLimiter;
