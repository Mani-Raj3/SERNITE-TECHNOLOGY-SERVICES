import Testimonial from "../models/Testimonial.js";
import asyncHandler from "../utils/asyncHandler.js";

const toPublicTestimonial = (testimonial) => ({
  id: testimonial._id,
  quote: testimonial.quote,
  authorName: testimonial.authorName,
  authorRole: testimonial.authorRole || "",
  companyName: testimonial.companyName || "",
  rating: typeof testimonial.rating === "number" ? testimonial.rating : null,
  featured: Boolean(testimonial.featured),
  publishedAt: testimonial.publishedAt,
  createdAt: testimonial.createdAt,
  updatedAt: testimonial.updatedAt
});

export const getPublishedTestimonials = asyncHandler(async (req, res) => {
  const { featured, limit } = req.query;
  const filter = { status: "published" };

  if (featured === "true") {
    filter.featured = true;
  } else if (featured === "false") {
    filter.featured = false;
  }

  const parsedLimit = Number.parseInt(limit, 10);
  const safeLimit = Number.isFinite(parsedLimit) ? Math.min(Math.max(parsedLimit, 1), 20) : 10;

  const testimonials = await Testimonial.find(filter)
    .sort({ featured: -1, publishedAt: -1, createdAt: -1 })
    .limit(safeLimit)
    .select("quote authorName authorRole companyName rating featured publishedAt createdAt updatedAt");

  res.status(200).json({
    success: true,
    message: "Testimonials fetched successfully.",
    data: testimonials.map(toPublicTestimonial)
  });
});

export default getPublishedTestimonials;
