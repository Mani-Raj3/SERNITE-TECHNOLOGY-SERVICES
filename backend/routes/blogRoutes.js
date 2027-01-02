import { Router } from "express";
import { getPublishedBlogBySlug, getPublishedBlogs } from "../controllers/blogController.js";

const router = Router();

router.get("/", getPublishedBlogs);
router.get("/:slug", getPublishedBlogBySlug);

export default router;
