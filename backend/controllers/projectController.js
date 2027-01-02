import Project from "../models/Project.js";
import asyncHandler from "../utils/asyncHandler.js";
import { AppError } from "../utils/AppError.js";

const toPublicProject = (project) => ({
  id: project._id,
  title: project.title,
  slug: project.slug,
  category: project.category,
  tagline: project.tagline || "",
  summary: project.summary,
  description: project.description,
  challenge: project.challenge || "",
  scope: Array.isArray(project.scope) ? project.scope : [],
  services: Array.isArray(project.services) ? project.services : [],
  serviceLinks: Array.isArray(project.serviceLinks)
    ? project.serviceLinks.map((item) => ({
        label: item?.label || "",
        to: item?.to || ""
      })).filter((item) => item.label && item.to)
    : [],
  technologies: Array.isArray(project.technologies) ? project.technologies : [],
  approach: Array.isArray(project.approach)
    ? project.approach.map((item) => ({
        title: item?.title || "",
        description: item?.description || ""
      })).filter((item) => item.title || item.description)
    : [],
  features: Array.isArray(project.features)
    ? project.features.map((item) => ({
        iconKey: item?.iconKey || "check-circle",
        title: item?.title || "",
        description: item?.description || ""
      })).filter((item) => item.title || item.description)
    : [],
  outcomes: Array.isArray(project.outcomes) ? project.outcomes : [],
  clientType: project.clientType || "",
  coverImage: project.coverImage || "",
  iconKey: project.iconKey || "layers",
  accent: project.accent || "blue",
  ctaHeading: project.ctaHeading || "",
  ctaText: project.ctaText || "",
  featured: Boolean(project.featured),
  status: project.status,
  publishedAt: project.publishedAt,
  createdAt: project.createdAt,
  updatedAt: project.updatedAt
});

export const getPublishedProjects = asyncHandler(async (req, res) => {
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

  const projects = await Project.find(filter)
    .sort({ publishedAt: -1, createdAt: -1 })
    .limit(safeLimit)
    .select("-__v");

  res.status(200).json({
    success: true,
    message: "Projects fetched successfully.",
    data: projects.map(toPublicProject)
  });
});

export const getPublishedProjectBySlug = asyncHandler(async (req, res) => {
  const slug = String(req.params.slug || "").trim().toLowerCase();
  if (!slug) {
    throw new AppError("Project not found.", 404);
  }

  const project = await Project.findOne({ slug, status: "published" }).select("-__v");
  if (!project) {
    throw new AppError("Project not found.", 404);
  }

  res.status(200).json({
    success: true,
    message: "Project fetched successfully.",
    data: toPublicProject(project)
  });
});

export default getPublishedProjects;
