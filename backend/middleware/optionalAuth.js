import mongoose from "mongoose";

import { AUTH_COOKIE_NAME } from "../config/cookie.js";
import User from "../models/User.js";
import { verifyToken } from "../utils/generateToken.js";

export const extractToken = (req) => {
  const cookieToken = req.cookies?.[AUTH_COOKIE_NAME];
  if (cookieToken) return cookieToken;

  const authHeader = req.headers.authorization;
  if (typeof authHeader === "string" && authHeader.startsWith("Bearer ")) {
    const bearerToken = authHeader.slice(7).trim();
    if (bearerToken) return bearerToken;
  }

  return null;
};

// Best-effort auth: attaches req.user when a valid session exists.
// Never blocks public requests (used for optional ownership linking).
export const optionalAuth = async (req, _res, next) => {
  try {
    const token = extractToken(req);
    if (!token) return next();

    const payload = verifyToken(token);
    if (!payload?.id || !mongoose.isValidObjectId(payload.id)) return next();

    const user = await User.findById(payload.id).select("-passwordHash");
    if (!user || !user.isActive) return next();
    if ((payload.tokenVersion ?? 0) !== (user.tokenVersion ?? 0)) return next();

    req.user = {
      id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role
    };
  } catch {
    // Ignore invalid/expired tokens on public routes.
  }

  return next();
};

export default optionalAuth;
