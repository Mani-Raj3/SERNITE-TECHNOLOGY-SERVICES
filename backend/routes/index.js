import { Router } from "express";
import authRoutes from "./authRoutes.js";
import contactRoutes from "./contactRoutes.js";
import quoteRoutes from "./quoteRoutes.js";
import careerRoutes from "./careerRoutes.js";
import blogRoutes from "./blogRoutes.js";
import projectRoutes from "./projectRoutes.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/contact", contactRoutes);
router.use("/quotes", quoteRoutes);
router.use("/careers", careerRoutes);
router.use("/blogs", blogRoutes);
router.use("/projects", projectRoutes);

export default router;
