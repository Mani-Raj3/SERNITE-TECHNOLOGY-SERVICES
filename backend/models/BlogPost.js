import mongoose from "mongoose";
import { BLOG_CATEGORIES, CONTENT_STATUSES } from "../config/constants.js";

const { Schema } = mongoose;

const blogPostSchema = new Schema(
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
      enum: BLOG_CATEGORIES
    },
    excerpt: {
      type: String,
      required: true,
      trim: true,
      maxlength: 400
    },
    content: {
      type: String,
      required: true,
      trim: true
    },
    tags: {
      type: [String],
      default: []
    },
    authorName: {
      type: String,
      trim: true,
      default: "SERNITE Team"
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null
    },
    coverImage: {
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
    readTimeMinutes: {
      type: Number,
      min: 1,
      default: 1
    },
    publishedAt: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

blogPostSchema.index({ status: 1, publishedAt: -1 });
blogPostSchema.index({ category: 1, status: 1 });

export default mongoose.model("BlogPost", blogPostSchema);
