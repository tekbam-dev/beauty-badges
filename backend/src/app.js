
// Import Express.
// Express helps us build our backend API.
import express from "express";

// Import Helmet.
// Helmet adds security-related HTTP headers.
import helmet from "helmet";

// Import CORS.
// CORS controls which browser origins can access our API.
import cors from "cors";

//Import Prisma 
import {prisma} from "./config/database.js"


// import userRoutes
import userRoutes from "./routes/userRoutes.js";

import path from "node:path";
import { fileURLToPath } from "node:url";


import sectionRoutes from "./routes/sectionRoutess.js";

import badgeRoutes from "./routes/badgeRoutes.js"


// Create an Express application.
// This app object will handle incoming HTTP requests.
const app = express();

// Register Helmet as application middleware.
// It adds security-related headers to HTTP responses.
app.use(helmet());

// Register CORS middleware.
// For now, we allow all origins.
// We will configure specific allowed origins later.
app.use(cors());

// Register JSON parsing middleware.
// This allows Express to read JSON request bodies.
// Example: { "name": "Beauty Badges" }
app.use(express.json());

// Create our first API endpoint.
// GET is the HTTP method.
// /api/health is the endpoint URL.


//User routes 
app.use("/api/users",userRoutes);


app.use("/api/sections", sectionRoutes);

app.use("/api/badges", badgeRoutes);


// Get the current directory of this file.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Make the public folder accessible.
app.use(express.static(path.join(__dirname, "../public")));

//Test Endpoint
app.get("/api/health", async (req, res) => {
  try {
    // Check whether the database is responding.
    await prisma.$queryRaw`SELECT 1`;

    // Return success if both Express and the database are working.
    res.status(200).json({
      success: true,
      message: "Beauty Badges API is running.",
      database: "connected"
    });

  } catch (error) {
    // Log the database error for debugging.
    console.error("Database health check failed:", error);

    // Return an error if the database is unavailable.
    res.status(503).json({
      success: false,
      message: "Beauty Badges API is running, but the database is unavailable.",
      database: "disconnected"
    });
  }
});




// Export the Express application.
// server.js will import and use this application.
export default app;
