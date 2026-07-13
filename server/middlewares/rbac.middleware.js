import ApiError from '../utils/ApiError.js';

/**
 * rbac.middleware.js
 * ------------------
 * `authorize(...roles)` restricts a route to specific roles. Must run
 * after `protect` so req.user.role is already populated.
 *   router.post('/loans/:id/freeze', protect, authorize(ROLES.ADMIN, ROLES.BRANCH_MANAGER), ...)
 */
export function authorize(...allowedRoles) {
  return (req, _res, next) => {
    if (!req.user) {
      throw ApiError.unauthorized('Authentication required before authorization');
    }

    if (!allowedRoles.includes(req.user.role)) {
      throw ApiError.forbidden('You do not have permission to perform this action');
    }

    next();
  };
}

export default authorize;
