import mongoose from "mongoose";

import { AUTH_COOKIE_NAME } from "../config/cookie.js";
import User from "../models/User.js";
import { verifyToken } from "../utils/generateToken.js";
import AppError from "../utils/AppError.js";
import asyncHandler from "../utils/asyncHandler.js";

const NOT_AUTHORIZED_MESSAGE = "Not authorized to access this route";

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

export const protect = asyncHandler(async (req, res, next) => {
  const token = extractToken(req);
  if (!token) {
    throw new AppError(NOT_AUTHORIZED_MESSAGE, 401);
  }

  let payload;
  try {
    payload = verifyToken(token);
  } catch (error) {
    throw new AppError(NOT_AUTHORIZED_MESSAGE, 401);
  }

  if (!payload?.id || !mongoose.isValidObjectId(payload.id)) {
    throw new AppError(NOT_AUTHORIZED_MESSAGE, 401);
  }

  const user = await User.findById(payload.id).select("-passwordHash");
  if (!user || !user.isActive) {
    throw new AppError(NOT_AUTHORIZED_MESSAGE, 401);
  }

  if ((payload.tokenVersion ?? 0) !== (user.tokenVersion ?? 0)) {
    throw new AppError(NOT_AUTHORIZED_MESSAGE, 401);
  }

  // Minimal request user loaded from DB; never includes passwordHash or body roles.
  req.user = {
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role
  };

  next();
});

export const authorize = (...roles) => {
  const allowedRoles = roles.flat();

  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return next(
        new AppError("You do not have permission to access this resource", 403)
      );
    }
    return next();
  };
};

export default protect;
