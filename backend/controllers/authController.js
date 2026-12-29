import { DEFAULT_USER_ROLE } from "../config/constants.js";
import User from "../models/User.js";
import { hashPassword, toSafeUser } from "../utils/authUtils.js";
import AppError from "../utils/AppError.js";
import asyncHandler from "../utils/asyncHandler.js";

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
    if (error.code === 11000) {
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

export default registerUser;
