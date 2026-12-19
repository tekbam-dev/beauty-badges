
import express from "express";
import { registerUser } from "../controllers/userController.js";

// Create an Express router.
const router = express.Router();

// Register a new user.
router.post("/", registerUser);

export default router;
