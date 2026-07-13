/**
 * Consistent success/error envelope for every API response, so the client
 * (and future modules) never have to guess the response shape.
 */
export function sendSuccess(res, { statusCode = 200, message = 'Success', data = null, meta } = {}) {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    ...(meta ? { meta } : {}),
  });
}

export function sendError(res, { statusCode = 500, message = 'Something went wrong', errors, ...rest } = {}) {
  return res.status(statusCode).json({
    success: false,
    message,
    ...(errors ? { errors } : {}),
    ...rest,
  });
}

export default { sendSuccess, sendError };
