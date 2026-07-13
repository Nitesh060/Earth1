import { env } from '../config/env.config.js';
import { sendError } from '../utils/apiResponse.js';

/**
 * errorHandler
 * ------------
 * Single place every thrown/forwarded error ends up. Must be registered
 * last, after all routes. Handles our own ApiError, Prisma errors, and
 * anything unexpected — always returning the same JSON envelope.
 */
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';

  // Prisma known-request errors (e.g. unique constraint violations) carry
  // a `code` like "P2002" — surface a clean 409 instead of a raw 500.
  if (err.code === 'P2002') {
    statusCode = 409;
    message = 'A record with these details already exists';
  }

  if (env.NODE_ENV === 'development' && !err.isOperational) {
    // eslint-disable-next-line no-console
    console.error(err);
  }

  return sendError(res, {
    statusCode,
    message,
    errors: err.errors,
    ...(env.NODE_ENV === 'development' ? { stack: err.stack } : {}),
  });
}

export default errorHandler;
