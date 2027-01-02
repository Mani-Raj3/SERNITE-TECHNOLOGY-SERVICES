import mongoose from "mongoose";
import {
  CONTACT_STATUSES,
  EMAIL_PATTERN,
  ENQUIRY_TYPES,
  PHONE_PATTERN
} from "../config/constants.js";

const { Schema } = mongoose;

const contactEnquirySchema = new Schema(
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
    enquiryType: {
      type: String,
      required: true,
      enum: ENQUIRY_TYPES
    },
    message: {
      type: String,
      required: true,
      trim: true,
      minlength: 20,
      maxlength: 5000
    },
    status: {
      type: String,
      enum: CONTACT_STATUSES,
      default: "new"
    },
    adminNotes: {
      type: String,
      trim: true,
      default: ""
    },
    respondedAt: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

contactEnquirySchema.index({ createdAt: -1 });
contactEnquirySchema.index({ status: 1, createdAt: -1 });
contactEnquirySchema.index({ email: 1 });
contactEnquirySchema.index({ user: 1, createdAt: -1 });

export default mongoose.model("ContactEnquiry", contactEnquirySchema);
