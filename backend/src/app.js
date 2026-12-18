
// Import Express.
// Express helps us build our backend API.
const express = require("express");

// Import Helmet.
// Helmet adds security-related HTTP headers.
const helmet = require("helmet");

// Import CORS.
// CORS controls which browser origins can access our API.
const cors = require("cors");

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
app.get("/api/health", (req, res) => {

  // Send a successful HTTP status (200).
  // Return a JSON response to the client.
  res.status(200).json({
    success: true,
    message: "Beauty Badges API is running."
  });

});

// Export the Express application.
// server.js will import and use this application.
module.exports = app;
