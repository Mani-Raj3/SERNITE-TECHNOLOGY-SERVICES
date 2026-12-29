import { body } from "express-validator";
import {
  BUDGET_RANGES,
  EMAIL_PATTERN,
  PHONE_PATTERN,
  PROJECT_TYPES,
  QUOTE_SERVICES,
  TIMELINES
} from "../config/constants.js";

export const quoteValidationRules = [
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
  body("projectType")
    .isIn(PROJECT_TYPES)
    .withMessage("Please select a valid project type."),
  body("services")
    .isArray({ min: 1 })
    .withMessage("Please select at least one service."),
  body("services.*")
    .isIn(QUOTE_SERVICES)
    .withMessage("One or more selected services are not supported."),
  body("budget")
    .optional({ values: "falsy" })
    .isIn(BUDGET_RANGES)
    .withMessage("Please select a valid budget range."),
  body("timeline")
    .optional({ values: "falsy" })
    .isIn(TIMELINES)
    .withMessage("Please select a valid timeline."),
  body("requirements")
    .trim()
    .isLength({ min: 30, max: 10000 })
    .withMessage("Please describe your project requirements in at least 30 characters.")
];

export default quoteValidationRules;
