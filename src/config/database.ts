import { PrismaClient } from "@prisma/client";

// Set DATABASE_URL if not already set
const DATABASE_URL =
  process.env.DATABASE_URL 

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: DATABASE_URL,
    },
  },
});

export default prisma;
