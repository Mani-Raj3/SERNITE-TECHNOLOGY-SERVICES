import mongoose from "mongoose";
import {
  BUDGET_RANGES,
  EMAIL_PATTERN,
  PHONE_PATTERN,
  PROJECT_TYPES,
  QUOTE_SERVICES,
  QUOTE_STATUSES,
  TIMELINES
} from "../config/constants.js";

const { Schema } = mongoose;

const quoteRequestSchema = new Schema(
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
    company: {
      type: String,
      trim: true,
      maxlength: 120,
      default: ""
    },
    projectType: {
      type: String,
      required: true,
      enum: PROJECT_TYPES
    },
    services: {
      type: [
        {
          type: String,
          enum: QUOTE_SERVICES,
          trim: true
        }
      ],
      required: true,
      validate: {
        validator: (value) => Array.isArray(value) && value.length > 0,
        message: "Please select at least one service."
      }
    },
    budget: {
      type: String,
      enum: ["", ...BUDGET_RANGES],
      default: ""
    },
    timeline: {
      type: String,
      enum: ["", ...TIMELINES],
      default: ""
    },
    requirements: {
      type: String,
      required: true,
      trim: true,
      minlength: 30,
      maxlength: 10000
    },
    status: {
      type: String,
      enum: QUOTE_STATUSES,
      default: "new"
    },
    estimatedAmount: {
      type: Number,
      default: null
    },
    adminNotes: {
      type: String,
      trim: true,
      default: ""
    },
    quotedAt: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

quoteRequestSchema.index({ createdAt: -1 });
quoteRequestSchema.index({ status: 1, createdAt: -1 });
quoteRequestSchema.index({ email: 1 });
quoteRequestSchema.index({ services: 1 });
quoteRequestSchema.index({ user: 1, createdAt: -1 });

export default mongoose.model("QuoteRequest", quoteRequestSchema);
