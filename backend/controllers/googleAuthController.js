import { AUTH_COOKIE_NAME, getAuthCookieOptions } from "../config/cookie.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";
import { generateToken } from "../utils/generateToken.js";
import { toSafeUser } from "../utils/authUtils.js";
import googleAuthService from "../services/googleAuthService.js";

export const createGoogleLoginHandler = (service = googleAuthService) =>
  asyncHandler(async (req, res) => {
    const idToken = req.body?.idToken;
    if (typeof idToken !== "string" || !idToken.trim()) {
      throw new AppError("A valid Google credential is required.", 400);
    }

    const user = await service.authenticate(idToken);
    const token = generateToken(user);

    res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());

    res.status(200).json({
      success: true,
      message: "Google sign-in successful",
      user: toSafeUser(user)
    });
  });

export const googleLogin = createGoogleLoginHandler();

export default googleLogin;
