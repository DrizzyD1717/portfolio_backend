import express from "express";
import { submitContactForm } from "../controllers/contactController.mjs";

const router = express.Router();

// This will handle POST requests sent to /api/contact
router.post("/", submitContactForm);

export default router;
