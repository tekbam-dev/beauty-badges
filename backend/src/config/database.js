
 // Load environment variables from .env.
import "dotenv/config";

// Import Prisma's SQLite driver adapter.
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

// Import the Prisma Client generated from our schema.
import { PrismaClient } from "../generated/prisma/client.ts";

// Check that the database connection URL exists.
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not defined in the .env file.");
}

// Create the SQLite adapter.
// This connects Prisma to the better-sqlite3 driver.
const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL,
});

// Create one Prisma Client instance.
// We will reuse this instance throughout the backend.
export const prisma = new PrismaClient({
  adapter,
});
