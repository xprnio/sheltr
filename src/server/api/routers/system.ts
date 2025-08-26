import { createTRPCRouter, publicProcedure } from "../trpc";

export const systemRouter = createTRPCRouter({
  info: publicProcedure.query(getSystemInfo),
});

async function getSystemInfo() {
  return {
    status: 'healthy',
    time: new Date(),
  };
}
