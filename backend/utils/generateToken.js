import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const JWT_ISSUER = "sernite";

export const generateToken = (user) =>
  jwt.sign(
    {
      id: String(user._id ?? user.id),
      role: user.role,
      tokenVersion: user.tokenVersion ?? 0
    },
    env.jwtSecret,
    {
      expiresIn: env.jwtExpiresIn,
      issuer: JWT_ISSUER
    }
  );

export const verifyToken = (token) =>
  jwt.verify(token, env.jwtSecret, { issuer: JWT_ISSUER });

export default generateToken;
