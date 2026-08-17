import { PrismaClient } from "@prisma/client";

// This prevents Next.js from creating too many database connections 
// when you are hot-reloading your app in development mode.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;