
import express from "express";

import { createBadge } from "../controllers/badgeController.js";

const router = express.Router();

router.post("/", createBadge);

export default router;
