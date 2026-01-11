import { baseProcedure, createTRPCRouter } from '../init';
import prisma from '@/lib/db';
export const appRouter = createTRPCRouter({
    // baseProcedure is used like a wrapper for API Calling wherer you can define the restrictions like whther the user has logged in or not & .query is the GET Request & .mutation is the POST Request
  getUsers: baseProcedure.query((opts) => {
      return prisma.user.findMany();
    }),
});
// export type definition of API
export type AppRouter = typeof appRouter;