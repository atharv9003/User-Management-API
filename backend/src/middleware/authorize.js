'use strict';

const ApiError = require('../utils/ApiError');

/**
 * Role-Based Authorization Middleware (RBAC)
 *
 * Must be used AFTER the `auth` middleware (which sets req.user).
 * Returns a middleware function that restricts access to specified roles.
 *
 * Usage:
 *   // Only admins
 *   router.get('/users', auth, authorize('admin'), controller.listUsers);
 *
 *   // Both admins and users (redundant here but shows the pattern)
 *   router.get('/tasks', auth, authorize('user', 'admin'), controller.getTasks);
 */
const authorize = (...roles) => {
  return (req, _res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new ApiError(
          403,
          `Access denied. Required role(s): [${roles.join(', ')}]. Your role: ${req.user.role}`
        )
      );
    }
    next();
  };
};

module.exports = authorize;
