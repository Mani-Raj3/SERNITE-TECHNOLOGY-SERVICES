import { body } from "express-validator";
import {
  EMAIL_PATTERN,
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH
} from "../config/constants.js";

export const registerValidationRules = [
  body("name")
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("Please enter your name (2-100 characters)."),
  body("email")
    .trim()
    .toLowerCase()
    .matches(EMAIL_PATTERN)
    .withMessage("Please enter a valid email address."),
  body("password")
    .isString()
    .withMessage("Password is required.")
    .bail()
    .isLength({ min: MIN_PASSWORD_LENGTH, max: MAX_PASSWORD_LENGTH })
    .withMessage(
      `Password must be between ${MIN_PASSWORD_LENGTH} and ${MAX_PASSWORD_LENGTH} characters.`
    )
    .matches(/[A-Za-z]/)
    .withMessage("Password must contain at least one letter.")
    .matches(/\d/)
    .withMessage("Password must contain at least one number.")
    .custom((value) => Buffer.byteLength(value, "utf8") <= MAX_PASSWORD_LENGTH)
    .withMessage("Password must be 72 bytes or fewer.")
];

export const loginValidationRules = [
  body("email")
    .trim()
    .toLowerCase()
    .matches(EMAIL_PATTERN)
    .withMessage("Please enter a valid email address."),
  body("password")
    .isString()
    .withMessage("Password is required.")
    .bail()
    .notEmpty()
    .withMessage("Password is required.")
];

export default registerValidationRules;
