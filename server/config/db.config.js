import { PrismaClient } from '@prisma/client';
import { env } from './env.config.js';

// Reuse a single PrismaClient instance across hot-reloads in development
// (nodemon) to avoid opening a new pool of connections to Neon on every
// restart. Standard pattern recommended by Prisma for serverless/dev.
const globalForPrisma = globalThis;

export const prisma =
  globalForPrisma.__bhumiPrisma ||
  new PrismaClient({
    log: env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  });

if (env.NODE_ENV !== 'production') {
  globalForPrisma.__bhumiPrisma = prisma;
}

export default prisma;
