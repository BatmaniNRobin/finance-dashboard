import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

// if prismaClient is null or undefined, create new instance
// prevents a million connections in development when hot reloading
export const prisma =
  globalForPrisma.prisma ?? new PrismaClient(); 

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}