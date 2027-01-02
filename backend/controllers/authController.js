import {
  AUTH_COOKIE_NAME,
  clearAuthCookieOptions,
  getAuthCookieOptions
} from "../config/cookie.js";
import { DEFAULT_USER_ROLE } from "../config/constants.js";
import User from "../models/User.js";
import { comparePassword, hashPassword, toSafeUser } from "../utils/authUtils.js";
import { generateToken } from "../utils/generateToken.js";
import AppError from "../utils/AppError.js";
import asyncHandler from "../utils/asyncHandler.js";

// Precomputed bcrypt hash (work factor 12) used for unknown-email comparisons
// so invalid emails and invalid passwords take comparable time.
const DUMMY_PASSWORD_HASH =
  "$2b$12$OTVyc2rSRkkQL61JeTGYIeFXLZb9FBFXcA.gY8csPJWAIS7UCke36";

const INVALID_CREDENTIALS_MESSAGE = "Invalid email or password";

export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const normalizedEmail = String(email).trim().toLowerCase();

  const existingUser = await User.exists({ email: normalizedEmail });
  if (existingUser) {
    throw new AppError("An account with this email already exists", 409);
  }

  const passwordHash = await hashPassword(password);

  let user;
  try {
    user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      // Public registration can never assign editor or admin roles.
      role: DEFAULT_USER_ROLE
    });
  } catch (error) {
    // Only a duplicate on the email index means "email already exists".
    // Other unique constraints must propagate to the central error handler.
    if (error.code === 11000 && error.keyPattern?.email) {
      throw new AppError("An account with this email already exists", 409);
    }
    throw error;
  }

  res.status(201).json({
    success: true,
    message: "Registration successful",
    user: toSafeUser(user)
  });
});

export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const normalizedEmail = String(email).trim().toLowerCase();

  const user = await User.findOne({ email: normalizedEmail }).select("+passwordHash");
  const passwordMatches = await comparePassword(
    password,
    user?.passwordHash || DUMMY_PASSWORD_HASH
  );

  if (!user || !passwordMatches) {
    throw new AppError(INVALID_CREDENTIALS_MESSAGE, 401);
  }

  if (!user.isActive) {
    throw new AppError("Your account is inactive. Please contact support.", 401);
  }

  await User.updateOne({ _id: user._id }, { $set: { lastLoginAt: new Date() } });

  const token = generateToken(user);
  res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());

  res.status(200).json({
    success: true,
    message: "Login successful",
    user: toSafeUser(user)
  });
});

export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    user: toSafeUser(req.user)
  });
});

export const logoutUser = asyncHandler(async (req, res) => {
  // Increment tokenVersion before reporting success so previously issued JWTs
  // are revoked immediately; any DB failure propagates to the error handler.
  await User.updateOne(
    { _id: req.user.id },
    { $inc: { tokenVersion: 1 } }
  );

  res.clearCookie(AUTH_COOKIE_NAME, clearAuthCookieOptions());

  res.status(200).json({
    success: true,
    message: "Logged out successfully"
  });
});

export default registerUser;
