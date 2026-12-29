import bcrypt from "bcryptjs";
import { BCRYPT_SALT_ROUNDS } from "../config/constants.js";

export const hashPassword = async (plainPassword) =>
  bcrypt.hash(plainPassword, BCRYPT_SALT_ROUNDS);

export const comparePassword = async (plainPassword, passwordHash) =>
  bcrypt.compare(plainPassword, passwordHash);

// Explicit whitelist: never include passwordHash or other sensitive fields.
export const toSafeUser = (user) => {
  if (!user) return null;

  const source = typeof user.toObject === "function" ? user.toObject() : user;

  return {
    id: String(source._id ?? source.id),
    name: source.name,
    email: source.email,
    role: source.role
  };
};
