import { Router } from "express";
import authRoutes from "./authRoutes.js";
import contactRoutes from "./contactRoutes.js";
import quoteRoutes from "./quoteRoutes.js";
import careerRoutes from "./careerRoutes.js";
import blogRoutes from "./blogRoutes.js";
import projectRoutes from "./projectRoutes.js";
import testimonialRoutes from "./testimonialRoutes.js";
import dashboardRoutes from "./dashboardRoutes.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/contact", contactRoutes);
router.use("/quotes", quoteRoutes);
router.use("/careers", careerRoutes);
router.use("/blogs", blogRoutes);
router.use("/projects", projectRoutes);
router.use("/testimonials", testimonialRoutes);
router.use("/dashboard", dashboardRoutes);

export default router;
