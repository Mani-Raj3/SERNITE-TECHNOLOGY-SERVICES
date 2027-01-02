import { Router } from "express";
import { getPublishedProjectBySlug, getPublishedProjects } from "../controllers/projectController.js";

const router = Router();

router.get("/", getPublishedProjects);
router.get("/:slug", getPublishedProjectBySlug);

export default router;
