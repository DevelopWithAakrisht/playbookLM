import { PrismaClient } from "@/generated/prisma/client";

// Adding Prisma Property to the Global Object

// Defining type for the Prisma
const globalForPrisma = global as unknown as {
  prisma: PrismaClient;
};

// Note By Adding Prisma to global it will prevent it from HotReload in the Dev Mode, since global is unaffected from HotReload and it is a bug in the dev mode so by storing it to the global object we can prevent this issue.

const Prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = Prisma;
}

export default Prisma;