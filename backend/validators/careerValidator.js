import { body } from "express-validator";
import {
  CAREER_ROLES,
  EMAIL_PATTERN,
  PHONE_PATTERN,
  URL_PATTERN
} from "../config/constants.js";

export const careerValidationRules = [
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
  body("role")
    .isIn(CAREER_ROLES)
    .withMessage("Please select a valid role."),
  body("portfolio")
    .optional({ values: "falsy" })
    .trim()
    .matches(URL_PATTERN)
    .withMessage("Please enter a valid URL starting with http:// or https://."),
  body("message")
    .trim()
    .isLength({ min: 20, max: 5000 })
    .withMessage("Please share your experience in at least 20 characters.")
];

export default careerValidationRules;
