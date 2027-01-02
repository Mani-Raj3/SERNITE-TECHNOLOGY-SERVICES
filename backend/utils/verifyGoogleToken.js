import { OAuth2Client } from "google-auth-library";

import { autoLinkExistingGoogleAccount, googleClientId, isGoogleAuthConfigured } from "../config/googleOAuth.js";
import { EMAIL_PATTERN } from "../config/constants.js";
import AppError from "./AppError.js";

let client = null;

const getClient = () => {
  if (!client) client = new OAuth2Client(googleClientId);
  return client;
};

/**
 * Verifies a Google Identity Services ID token using Google's public JWKS.
 * Never trusts client-supplied email/name; only the verified token payload is used.
 */
export const verifyGoogleIdToken = async (idToken) => {
  if (!isGoogleAuthConfigured()) {
    throw new AppError("Google Sign-In is not configured yet.", 503);
  }

  if (typeof idToken !== "string" || idToken.trim().length === 0 || idToken.length > 8192) {
    throw new AppError("A valid Google credential is required.", 400);
  }

  let payload;
  try {
    const ticket = await getClient().verifyIdToken({
      idToken: idToken.trim(),
      audience: googleClientId
    });
    payload = ticket.getPayload();
  } catch {
    throw new AppError("Google authentication failed. Please try again.", 401);
  }

  const email = typeof payload?.email === "string" ? payload.email.trim().toLowerCase() : "";
  const sub = typeof payload?.sub === "string" ? payload.sub.trim() : "";
  const emailVerified = payload?.email_verified === true;

  if (!sub || !EMAIL_PATTERN.test(email) || !emailVerified) {
    throw new AppError("Google authentication failed. Please try again.", 401);
  }

  const rawName = typeof payload?.name === "string" ? payload.name.trim() : "";
  const name = rawName.slice(0, 100) || email.split("@")[0].slice(0, 100);

  return {
    sub,
    email,
    name: name.length >= 2 ? name : `${name}_user`.slice(0, 100),
    emailVerified: true,
    autoLinkExisting: autoLinkExistingGoogleAccount
  };
};

export default verifyGoogleIdToken;
