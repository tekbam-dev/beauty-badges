
// Load environment variables from the .env file.
// This makes variables such as PORT available through process.env.
import "dotenv/config";

// Import our Express application.
// We configured this application inside app.js.
import app from "./app.js";

// Read the PORT environment variable.
// If PORT is not configured, use 5000 as the default.
const PORT = process.env.PORT || 5000;

// Start the HTTP server.
// The application will listen for incoming requests on this port.
app.listen(PORT, () => {

  // Display a message when the server starts successfully.
  console.log(`Beauty Badges server running on port ${PORT}`);

});
