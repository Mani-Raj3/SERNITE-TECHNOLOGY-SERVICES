import { AUTH_COOKIE_NAME } from "./constants.js";
import { env } from "./env.js";

const DURATION_UNITS_MS = {
  s: 1000,
  m: 60 * 1000,
  h: 60 * 60 * 1000,
  d: 24 * 60 * 60 * 1000
};

export const getJwtMaxAgeMs = () => {
  const match = /^(\d+)(s|m|h|d)$/.exec(env.jwtExpiresIn);
  if (!match) return undefined;
  return Number(match[1]) * DURATION_UNITS_MS[match[2]];
};

export const getAuthCookieOptions = () => ({
  httpOnly: true,
  secure: env.nodeEnv === "production",
  sameSite: env.nodeEnv === "production" ? "strict" : "lax",
  path: "/",
  maxAge: getJwtMaxAgeMs()
});

export const clearAuthCookieOptions = () => ({
  httpOnly: true,
  secure: env.nodeEnv === "production",
  sameSite: env.nodeEnv === "production" ? "strict" : "lax",
  path: "/"
});

export { AUTH_COOKIE_NAME };
