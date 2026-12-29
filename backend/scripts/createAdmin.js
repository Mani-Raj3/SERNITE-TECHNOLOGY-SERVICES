import "dotenv/config";
import path from "node:path";
import { pathToFileURL } from "node:url";

import {
  EMAIL_PATTERN,
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH
} from "../config/constants.js";
import { connectDB, disconnectDB } from "../config/db.js";
import User from "../models/User.js";
import { hashPassword } from "../utils/authUtils.js";

const isDirectRun =
  Boolean(process.argv[1]) &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

export async function createAdmin() {
  const name = process.env.ADMIN_NAME?.trim();
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!name || !email || !password) {
    throw new Error(
      "Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD before running the bootstrap script."
    );
  }

  if (name.length < 2 || name.length > 100) {
    throw new Error("ADMIN_NAME must be between 2 and 100 characters.");
  }

  if (!EMAIL_PATTERN.test(email)) {
    throw new Error("ADMIN_EMAIL must be a valid email address.");
  }

  if (
    password.length < MIN_PASSWORD_LENGTH ||
    password.length > MAX_PASSWORD_LENGTH ||
    Buffer.byteLength(password, "utf8") > MAX_PASSWORD_LENGTH ||
    !/[A-Za-z]/.test(password) ||
    !/\d/.test(password)
  ) {
    throw new Error(
      `ADMIN_PASSWORD must be ${MIN_PASSWORD_LENGTH}-${MAX_PASSWORD_LENGTH} characters and include at least one letter and one number.`
    );
  }

  await connectDB();

  try {
    const existingAdmin = await User.exists({ role: "admin" });
    if (existingAdmin) {
      throw new Error("An admin account already exists. Refusing to create another initial admin.");
    }

    const existingEmail = await User.exists({ email });
    if (existingEmail) {
      throw new Error("An account with ADMIN_EMAIL already exists.");
    }

    const passwordHash = await hashPassword(password);

    await User.create({
      name,
      email,
      passwordHash,
      role: "admin"
    });

    console.log("Admin account created successfully.");
  } finally {
    await disconnectDB().catch(() => {});
  }
}

if (isDirectRun) {
  createAdmin()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error(`Admin bootstrap failed: ${error.message}`);
      process.exit(1);
    });
}
