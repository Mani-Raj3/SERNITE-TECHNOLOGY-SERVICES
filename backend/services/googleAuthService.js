import { randomBytes } from "node:crypto";

import { DEFAULT_USER_ROLE } from "../config/constants.js";
import User from "../models/User.js";
import AppError from "../utils/AppError.js";
import { hashPassword } from "../utils/authUtils.js";
import verifyGoogleIdToken from "../utils/verifyGoogleToken.js";

const INACTIVE_MESSAGE = "Your account is inactive. Please contact support.";
const EXISTING_ACCOUNT_MESSAGE =
  "An account with this email already exists. Please sign in with your email and password.";

/**
 * Factory allows isolated testing with a stubbed token verifier while the
 * production controller always uses Google's real JWKS verification.
 */
export const createGoogleAuthService = ({
  verifyIdToken = verifyGoogleIdToken,
  hashFn = hashPassword
} = {}) => ({
  async authenticate(idToken) {
    let identity;
    try {
      identity = await verifyIdToken(idToken);
    } catch (error) {
      if (error instanceof AppError) throw error;
      throw new AppError("Google authentication failed. Please try again.", 401);
    }

    if (identity?.emailVerified !== true) {
      throw new AppError("Google authentication failed. Please try again.", 401);
    }
    const { sub, email, name, autoLinkExisting } = identity;

    // googleId is select:false on the User schema, so request it explicitly.
    const existing = await User.findOne({ email }).select("+googleId");
    if (existing) {
      if (!existing.isActive) {
        throw new AppError(INACTIVE_MESSAGE, 401);
      }

      if (existing.googleId && existing.googleId !== sub) {
        throw new AppError(EXISTING_ACCOUNT_MESSAGE, 409);
      }

      if (existing.googleId !== sub) {
        // Never auto-link inactive, editor, or admin accounts; privileged
        // accounts must explicitly sign in with their password.
        if (!autoLinkExisting || existing.role !== DEFAULT_USER_ROLE) {
          throw new AppError(EXISTING_ACCOUNT_MESSAGE, 409);
        }
        existing.googleId = sub;
      }

      existing.lastLoginAt = new Date();
      return await existing.save();
    }

    const googleIdTaken = await User.exists({ googleId: sub });
    if (googleIdTaken) {
      throw new AppError(EXISTING_ACCOUNT_MESSAGE, 409);
    }

    // Google-only accounts receive an unguessable random password hash so the
    // User model invariant stays intact and password login can never succeed.
    const disabledPasswordHash = await hashFn(randomBytes(32).toString("hex"));

    try {
      const user = await User.create({
        name,
        email,
        googleId: sub,
        passwordHash: disabledPasswordHash,
        role: DEFAULT_USER_ROLE,
        isActive: true,
        lastLoginAt: new Date()
      });
      return user;
    } catch (error) {
      if (error.code === 11000 && (error.keyPattern?.email || error.keyPattern?.googleId)) {
        throw new AppError(EXISTING_ACCOUNT_MESSAGE, 409);
      }
      throw error;
    }
  }
});

export const googleAuthService = createGoogleAuthService();
export default googleAuthService;
