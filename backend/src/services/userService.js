'use strict';

const { validationResult } = require('express-validator');
const User                 = require('../models/User');
const ApiError             = require('../utils/ApiError');

/**
 * User Service — Business Logic Layer for User CRUD
 */

const handleValidationErrors = (req) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ApiError(422, 'Validation failed', errors.array());
  }
};

/**
 * Create a new user (Admin only context).
 * @param {import('express').Request} req
 * @returns {Promise<Object>} user
 */
const createUser = async (req) => {
  handleValidationErrors(req);

  const { name, email, password, role } = req.body;

  // Check for duplicate email
  const existing = await User.findOne({ email });
  if (existing) {
    throw new ApiError(409, 'An account with this email already exists');
  }

  // Password will be hashed by User schema pre-save hook
  const user = await User.create({
    name,
    email,
    password,
    role: role || 'user',
  });

  return user;
};

/**
 * Update an existing user (Admin only context).
 * @param {string} userId
 * @param {import('express').Request} req
 * @returns {Promise<Object>} updated user
 */
const updateUser = async (userId, req) => {
  handleValidationErrors(req);

  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  const { name, email, password, role } = req.body;

  // If email is changing, check for uniqueness
  if (email && email.toLowerCase() !== user.email.toLowerCase()) {
    const existing = await User.findOne({ email });
    if (existing) {
      throw new ApiError(409, 'An account with this email already exists');
    }
    user.email = email;
  }

  if (name !== undefined) user.name = name;
  if (role !== undefined) user.role = role;
  if (password !== undefined) user.password = password;

  await user.save(); // Save triggers the pre-save hooks (like password hashing)
  return user;
};

module.exports = { createUser, updateUser };
