'use strict';

const jwt     = require('jsonwebtoken');
const User    = require('../models/User');
const ApiError = require('../utils/ApiError');

/**
 * JWT Authentication Middleware
 *
 * Verifies the Bearer token from the Authorization header.
 * On success, attaches `req.user` with { id, role } for downstream use.
 * On failure, throws ApiError(401) — caught by the centralized errorHandler.
 *
 * Usage:
 *   router.get('/protected', auth, controller.handler);
 */
const auth = async (req, _res, next) => {
  try {
    // ── 1. Extract token ───────────────────────────────────────────────────
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new ApiError(401, 'Access denied. No token provided.'));
    }

    const token = authHeader.split(' ')[1];

    // ── 2. Verify signature and expiry ────────────────────────────────────
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ── 3. Confirm user still exists in DB ────────────────────────────────
    // This prevents deleted users from accessing resources with old tokens
    const user = await User.findById(decoded.id).select('_id role');
    if (!user) {
      return next(new ApiError(401, 'The user associated with this token no longer exists.'));
    }

    // ── 4. Attach to request context ──────────────────────────────────────
    req.user = { id: user._id.toString(), role: user.role };

    next();
  } catch (err) {
    // jwt.verify throws JsonWebTokenError or TokenExpiredError
    // — these are handled in the centralized errorHandler
    next(err);
  }
};

module.exports = auth;
