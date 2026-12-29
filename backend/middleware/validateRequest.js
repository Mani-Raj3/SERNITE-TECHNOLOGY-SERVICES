import { validationResult } from "express-validator";
import { AppError } from "../utils/AppError.js";

export const validateRequest = (req, res, next) => {
  const result = validationResult(req);

  if (!result.isEmpty()) {
    const errors = result.array().map(({ path, msg }) => ({
      field: path,
      message: msg
    }));
    return next(new AppError("Validation failed", 400, errors));
  }

  next();
};

export default validateRequest;
