import { Router } from "express";
import { getPublishedTestimonials } from "../controllers/testimonialController.js";

const router = Router();

router.get("/", getPublishedTestimonials);

export default router;
