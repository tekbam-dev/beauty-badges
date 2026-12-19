import express from "express";

import { getSection } from "../controllers/sectionController.js";

const router = express.Router();

// Get a section using its ID.
router.get("/:id", getSection);

export default router;