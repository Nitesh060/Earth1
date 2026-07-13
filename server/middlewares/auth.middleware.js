import ApiError from '../utils/ApiError.js';
import { verifyAccessToken } from '../utils/jwt.util.js';
import asyncHandler from '../utils/asyncHandler.js';

/**
 * auth.middleware.js
 * ------------------
 * `protect` reads a Bearer token, verifies it, and attaches the decoded
 * payload ({ id, role }) to req.user. Used by GET /api/v1/auth/me today;
 * every future protected route applies it the same way:
 *   router.get('/loans', protect, loanController.list)
 */
export const protect = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    throw ApiError.unauthorized('Authentication token missing');
  }

  const token = header.split(' ')[1];

  try {
    req.user = verifyAccessToken(token);
    next();
  } catch {
    throw ApiError.unauthorized('Invalid or expired token');
  }
});

export default protect;
