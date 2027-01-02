import mongoose from "mongoose";
import {
  CAREER_ROLES,
  CAREER_STATUSES,
  EMAIL_PATTERN,
  PHONE_PATTERN,
  URL_PATTERN
} from "../config/constants.js";

const { Schema } = mongoose;

const resumeSchema = new Schema(
  {
    originalName: { type: String, required: true, trim: true },
    storedName: { type: String, required: true, trim: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true, min: 1 },
    path: { type: String, required: true }
  },
  { _id: false }
);

const careerApplicationSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true
    },
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 120
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      match: EMAIL_PATTERN
    },
    phone: {
      type: String,
      trim: true,
      match: PHONE_PATTERN,
      default: ""
    },
    role: {
      type: String,
      required: true,
      enum: CAREER_ROLES
    },
    portfolio: {
      type: String,
      trim: true,
      match: URL_PATTERN,
      default: ""
    },
    message: {
      type: String,
      required: true,
      trim: true,
      minlength: 20,
      maxlength: 5000
    },
    resume: {
      type: resumeSchema,
      default: null
    },
    status: {
      type: String,
      enum: CAREER_STATUSES,
      default: "new"
    },
    adminNotes: {
      type: String,
      trim: true,
      default: ""
    }
  },
  { timestamps: true }
);

careerApplicationSchema.index({ createdAt: -1 });
careerApplicationSchema.index({ status: 1, createdAt: -1 });
careerApplicationSchema.index({ role: 1 });
careerApplicationSchema.index({ email: 1 });
careerApplicationSchema.index({ user: 1, createdAt: -1 });

export default mongoose.model("CareerApplication", careerApplicationSchema);
