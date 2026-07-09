'use strict';

const ApiError = require('../utils/ApiError');
const logger   = require('../utils/logger');

/**
 * Centralized Express error handler.
 *
 * All errors in the app should either:
 *   1. Be an ApiError (operational) — send structured JSON response
 *   2. Be an unexpected error       — log and return generic 500
 *
 * This middleware must be registered LAST in server.js (after all routes).
 */
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  let error = { ...err, message: err.message };

  // ── Mongoose: Invalid ObjectId ────────────────────────────────────────────
  if (err.name === 'CastError') {
    error = new ApiError(400, `Invalid ID format: ${err.value}`);
  }

  // ── Mongoose: Duplicate Key ───────────────────────────────────────────────
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    error = new ApiError(409, `Duplicate value for field: ${field}`);
  }

  // ── Mongoose: Validation Error ────────────────────────────────────────────
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    error = new ApiError(400, messages.join(', '));
  }

  // ── JWT: Invalid Token ────────────────────────────────────────────────────
  if (err.name === 'JsonWebTokenError') {
    error = new ApiError(401, 'Invalid token. Please log in again.');
  }

  // ── JWT: Expired Token ────────────────────────────────────────────────────
  if (err.name === 'TokenExpiredError') {
    error = new ApiError(401, 'Token expired. Please log in again.');
  }

  // ── Log non-operational (unexpected) errors ───────────────────────────────
  if (!err.isOperational) {
    logger.error(`UNEXPECTED ERROR: ${err.message}`, { stack: err.stack });
  }

  const statusCode = error.statusCode || 500;
  const message    = error.message    || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    message,
    ...(error.errors && error.errors.length > 0 && { errors: error.errors }),
    // Only expose stack trace in development — never in production
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorHandler;
