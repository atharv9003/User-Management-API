'use strict';

/**
 * Standardized API response wrapper.
 *
 * Every successful response from this API follows the same shape:
 * {
 *   success : true,
 *   message : "...",
 *   data    : { ... }
 * }
 *
 * Usage:
 *   res.status(200).json(new ApiResponse(200, 'Task fetched', task));
 *   res.status(201).json(new ApiResponse(201, 'Task created', task));
 */
class ApiResponse {
  /**
   * @param {number} statusCode - HTTP status code
   * @param {string} message    - Human-readable success message
   * @param {*}      data       - Response payload (object, array, or null)
   */
  constructor(statusCode, message, data = null) {
    this.success    = statusCode < 400;
    this.statusCode = statusCode;
    this.message    = message;
    this.data       = data;
  }
}

module.exports = ApiResponse;
