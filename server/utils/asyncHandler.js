/**
 * Wrap async route/controller handlers so a rejected promise is forwarded
 * to Express's error-handling middleware instead of crashing the process.
 *   router.get('/health', asyncHandler(healthController.check))
 */
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;
