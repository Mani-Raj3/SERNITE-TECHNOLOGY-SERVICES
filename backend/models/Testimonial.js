import mongoose from "mongoose";
import { TESTIMONIAL_STATUSES } from "../config/constants.js";

const { Schema } = mongoose;

const testimonialSchema = new Schema(
  {
    quote: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000
    },
    authorName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    authorRole: {
      type: String,
      trim: true,
      default: ""
    },
    companyName: {
      type: String,
      trim: true,
      default: ""
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: null
    },
    projectRef: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      default: null
    },
    featured: {
      type: Boolean,
      default: false
    },
    status: {
      type: String,
      enum: TESTIMONIAL_STATUSES,
      default: "pending"
    },
    publishedAt: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

testimonialSchema.index({ status: 1, featured: 1, createdAt: -1 });
testimonialSchema.index({ projectRef: 1 });

export default mongoose.model("Testimonial", testimonialSchema);
