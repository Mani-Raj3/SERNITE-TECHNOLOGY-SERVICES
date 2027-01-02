import mongoose from "mongoose";
import { DEFAULT_USER_ROLE, EMAIL_PATTERN, USER_ROLES } from "../config/constants.js";

const { Schema } = mongoose;

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 2,
      maxlength: 100
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [EMAIL_PATTERN, "Please enter a valid email address"]
    },
    passwordHash: {
      type: String,
      required: [true, "Password hash is required"],
      select: false
    },
    // Optional Google Identity Services "sub" claim for Google Sign-In accounts.
    // No default: unset accounts omit the field entirely. The unique index is
    // partial (see syncUserIndexes) so null values can never collide.
    googleId: {
      type: String,
      select: false
    },
    role: {
      type: String,
      enum: USER_ROLES,
      default: DEFAULT_USER_ROLE
    },
    isActive: {
      type: Boolean,
      default: true
    },
    lastLoginAt: {
      type: Date,
      default: null
    },
    // Incremented to revoke previously issued JWTs without a token blacklist.
    tokenVersion: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  // Indexes are created/synced explicitly by syncUserIndexes at startup so a
  // legacy sparse unique googleId index cannot collide with null-valued docs.
  { timestamps: true, autoIndex: false }
);

export default mongoose.model("User", userSchema);
