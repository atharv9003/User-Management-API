'use strict';

/**
 * Custom operational error class.
 *
 * Distinguishes between operational errors (expected, safe to send to client)
 * and programming errors (bugs — should crash/alert in production).
 *
 * Usage:
 *   throw new ApiError(404, 'Task not found');
 *   throw new ApiError(403, 'Not authorized to perform this action');
 */
class ApiError extends Error {
  /**
   * @param {number} statusCode - HTTP status code (e.g. 400, 401, 403, 404, 500)
   * @param {string} message    - Human-readable error message
   * @param {Array}  errors     - Optional array of validation errors
   */
  constructor(statusCode, message, errors = []) {
    super(message);

    this.statusCode    = statusCode;
    this.status        = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;   // Mark as operational so errorHandler knows it's safe
    this.errors        = errors; // Holds express-validator error array when needed

    // Capture stack trace, excluding the constructor call from it
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = ApiError;
