import BlogPost from "../models/BlogPost.js";
import asyncHandler from "../utils/asyncHandler.js";
import { AppError } from "../utils/AppError.js";

const toPublicBlog = (post) => ({
  id: post._id,
  title: post.title,
  slug: post.slug,
  category: post.category,
  excerpt: post.excerpt,
  content: post.content,
  intro: post.intro || "",
  sections: Array.isArray(post.sections)
    ? post.sections.map((section) => ({
        heading: section?.heading || "",
        paragraphs: Array.isArray(section?.paragraphs) ? section.paragraphs : [],
        bullets: Array.isArray(section?.bullets) ? section.bullets : []
      }))
    : [],
  takeaways: Array.isArray(post.takeaways) ? post.takeaways : [],
  relatedSlugs: Array.isArray(post.relatedSlugs) ? post.relatedSlugs : [],
  ctaHeading: post.ctaHeading || "",
  ctaText: post.ctaText || "",
  iconKey: post.iconKey || "layers",
  accent: post.accent || "blue",
  tags: Array.isArray(post.tags) ? post.tags : [],
  authorName: post.authorName || "SERNITE Team",
  coverImage: post.coverImage || "",
  featured: Boolean(post.featured),
  readTimeMinutes: post.readTimeMinutes || 1,
  publishedAt: post.publishedAt,
  createdAt: post.createdAt,
  updatedAt: post.updatedAt
});

export const getPublishedBlogs = asyncHandler(async (req, res) => {
  const { category, featured, limit } = req.query;
  const filter = { status: "published" };

  if (typeof category === "string" && category.trim() && category.trim() !== "All") {
    filter.category = category.trim();
  }

  if (featured === "true") {
    filter.featured = true;
  }

  const parsedLimit = Number.parseInt(limit, 10);
  const safeLimit = Number.isFinite(parsedLimit) ? Math.min(Math.max(parsedLimit, 1), 50) : 20;

  const posts = await BlogPost.find(filter)
    .sort({ publishedAt: -1, createdAt: -1 })
    .limit(safeLimit)
    .select("-__v");

  res.status(200).json({
    success: true,
    message: "Blog posts fetched successfully.",
    data: posts.map(toPublicBlog)
  });
});

export const getPublishedBlogBySlug = asyncHandler(async (req, res) => {
  const slug = String(req.params.slug || "").trim().toLowerCase();
  if (!slug) {
    throw new AppError("Blog post not found.", 404);
  }

  const post = await BlogPost.findOne({ slug, status: "published" }).select("-__v");
  if (!post) {
    throw new AppError("Blog post not found.", 404);
  }

  res.status(200).json({
    success: true,
    message: "Blog post fetched successfully.",
    data: toPublicBlog(post)
  });
});

export default getPublishedBlogs;
