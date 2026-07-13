import { prisma } from '../config/db.config.js';
import { sendSuccess } from '../utils/apiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

/**
 * GET /api/v1/health
 * Reports server liveness plus a real Neon PostgreSQL round-trip via
 * Prisma, so this one endpoint proves the whole foundation is wired up.
 */
export const checkHealth = asyncHandler(async (_req, res) => {
  let database = 'not_configured';

  if (process.env.DATABASE_URL) {
    try {
      await prisma.$queryRaw`SELECT 1`;
      database = 'connected';
    } catch {
      database = 'unreachable';
    }
  }

  return sendSuccess(res, {
    message: 'Bhumi AI API is running',
    data: {
      status: 'ok',
      uptimeSeconds: Math.round(process.uptime()),
      database,
      timestamp: new Date().toISOString(),
    },
  });
});

export default { checkHealth };
