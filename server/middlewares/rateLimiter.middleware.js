import rateLimit from 'express-rate-limit';
import { sendError } from '../utils/apiResponse.js';

/**
 * Applied only to login/register — generous enough for normal typos,
 * tight enough to slow down credential-stuffing / brute force.
 */
export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => {
    sendError(res, {
      statusCode: 429,
      message: 'Too many attempts — please try again in a few minutes',
    });
  },
});

export default authRateLimiter;
