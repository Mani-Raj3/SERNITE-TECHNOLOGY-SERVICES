import QuoteRequest from "../models/QuoteRequest.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createQuoteRequest = asyncHandler(async (req, res) => {
  const {
    name,
    email,
    phone,
    company,
    projectType,
    services,
    budget,
    timeline,
    requirements
  } = req.body;

  const quote = await QuoteRequest.create({
    user: req.user?.id || null,
    name,
    email,
    phone: phone || "",
    company: company || "",
    projectType,
    services,
    budget: budget || "",
    timeline: timeline || "",
    requirements
  });

  res.status(201).json({
    success: true,
    message: "Your quote request has been received. We will review your requirements shortly.",
    data: {
      id: quote._id,
      projectType: quote.projectType,
      services: quote.services,
      status: quote.status,
      createdAt: quote.createdAt
    }
  });
});

export default createQuoteRequest;
