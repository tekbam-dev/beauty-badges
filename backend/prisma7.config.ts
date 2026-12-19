// Load environment variables from the backend/.env file.
import "dotenv/config";

// Import Prisma's configuration helper.
import { defineConfig } from "prisma/config";

// Export the configuration Prisma CLI will use.
export default defineConfig({

  // Tell Prisma where our schema file is located.
  schema: "prisma/schema.prisma",

  // Tell Prisma where to save database migration files.
  migrations: {
    path: "prisma/migrations",
  },

  // Configure the database connection.
  datasource: {
    url: process.env.DATABASE_URL,
  },

});