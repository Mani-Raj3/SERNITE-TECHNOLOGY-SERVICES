import { body } from "express-validator";
import { EMAIL_PATTERN, ENQUIRY_TYPES, PHONE_PATTERN } from "../config/constants.js";

export const contactValidationRules = [
  body("name")
    .trim()
    .isLength({ min: 2, max: 120 })
    .withMessage("Please enter your full name."),
  body("email")
    .trim()
    .toLowerCase()
    .matches(EMAIL_PATTERN)
    .withMessage("Please enter a valid email address."),
  body("phone")
    .optional({ values: "falsy" })
    .trim()
    .matches(PHONE_PATTERN)
    .withMessage("Please enter a valid phone number."),
  body("company")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ max: 120 })
    .withMessage("Company name must be 120 characters or fewer."),
  body("enquiryType")
    .isIn(ENQUIRY_TYPES)
    .withMessage("Please select a valid enquiry type."),
  body("message")
    .trim()
    .isLength({ min: 20, max: 5000 })
    .withMessage("Please describe your enquiry in at least 20 characters.")
];

export default contactValidationRules;
