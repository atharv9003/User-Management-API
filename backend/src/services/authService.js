'use strict';

const { validationResult } = require('express-validator');
const ApiError             = require('../utils/ApiError');
const User                 = require('../models/User');

/**
 * Auth Service — Business Logic Layer
 *
 * Controllers call these functions. Keeping business logic here (not in
 * controllers) makes it easier to test independently and re-use across
 * different transport layers (REST, GraphQL, gRPC, etc.)
 */

/**
 * Validates express-validator results and throws ApiError on failure.
 * @param {import('express').Request} req
 */
const handleValidationErrors = (req) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ApiError(422, 'Validation failed', errors.array());
  }
};

/**
 * Register a new user.
 * @returns {{ user: Object, token: string }}
 */
const register = async (req) => {
  handleValidationErrors(req);

  const { name, email, password } = req.body;

  // Check for duplicate email before hitting the DB unique index
  const existing = await User.findOne({ email });
  if (existing) {
    throw new ApiError(409, 'An account with this email already exists');
  }

  // Password is hashed in the User model's pre-save hook
  const user  = await User.create({ name, email, password });
  const token = user.generateAuthToken();

  return { user, token };
};

/**
 * Login an existing user.
 * @returns {{ user: Object, token: string }}
 */
const login = async (req) => {
  handleValidationErrors(req);

  const { email, password } = req.body;

  // Explicitly select password (it's `select: false` on the schema)
  const user = await User.findOne({ email }).select('+password');

  // Deliberately vague error — don't tell attacker which field is wrong
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const token = user.generateAuthToken();

  // Remove password from the returned object
  user.password = undefined;

  return { user, token };
};

/**
 * Get the current authenticated user's profile.
 * @param {string} userId - from req.user.id after JWT verification
 * @returns {Object} user
 */
const getMe = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(404, 'User not found');
  }
  return user;
};

module.exports = { register, login, getMe };
