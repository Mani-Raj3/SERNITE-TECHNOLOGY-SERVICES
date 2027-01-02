import mongoose from "mongoose";
import { CONTENT_STATUSES, PORTFOLIO_CATEGORIES } from "../config/constants.js";

const { Schema } = mongoose;

const projectSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/
    },
    category: {
      type: String,
      required: true,
      enum: PORTFOLIO_CATEGORIES
    },
    tagline: {
      type: String,
      trim: true,
      default: ""
    },
    summary: {
      type: String,
      required: true,
      trim: true,
      maxlength: 400
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    challenge: {
      type: String,
      trim: true,
      default: ""
    },
    solution: {
      type: String,
      trim: true,
      default: ""
    },
    scope: {
      type: [String],
      default: []
    },
    services: {
      type: [String],
      default: []
    },
    serviceLinks: {
      type: [
        {
          label: { type: String, trim: true, default: "" },
          to: { type: String, trim: true, default: "" },
          _id: false
        }
      ],
      default: []
    },
    technologies: {
      type: [String],
      default: []
    },
    approach: {
      type: [
        {
          title: { type: String, trim: true, default: "" },
          description: { type: String, trim: true, default: "" },
          _id: false
        }
      ],
      default: []
    },
    features: {
      type: [
        {
          iconKey: { type: String, trim: true, default: "check-circle" },
          title: { type: String, trim: true, default: "" },
          description: { type: String, trim: true, default: "" },
          _id: false
        }
      ],
      default: []
    },
    outcomes: {
      type: [String],
      default: []
    },
    clientType: {
      type: String,
      trim: true,
      default: ""
    },
    coverImage: {
      type: String,
      trim: true,
      default: ""
    },
    iconKey: {
      type: String,
      trim: true,
      default: "layers"
    },
    accent: {
      type: String,
      trim: true,
      default: "blue"
    },
    ctaHeading: {
      type: String,
      trim: true,
      default: ""
    },
    ctaText: {
      type: String,
      trim: true,
      default: ""
    },
    featured: {
      type: Boolean,
      default: false
    },
    status: {
      type: String,
      enum: CONTENT_STATUSES,
      default: "draft"
    },
    publishedAt: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

projectSchema.index({ status: 1, publishedAt: -1 });
projectSchema.index({ category: 1, status: 1 });

export default mongoose.model("Project", projectSchema);
