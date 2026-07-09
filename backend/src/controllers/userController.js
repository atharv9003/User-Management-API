'use strict';

const User        = require('../models/User');
const userService = require('../services/userService');
const ApiResponse = require('../utils/ApiResponse');
const ApiError    = require('../utils/ApiError');

/**
 * User Controller (Admin only)
 *
 * These endpoints are restricted to admins via the authorize middleware
 * applied in userRoutes.js.
 */

/**
 * GET /api/v1/users
 * Admin only — list all users with pagination
 */
const getAllUsers = async (req, res, next) => {
  try {
    const page  = Math.max(1, parseInt(req.query.page,  10) || 1);
    const limit = Math.min(50, parseInt(req.query.limit, 10) || 10);
    const skip  = (page - 1) * limit;

    const [users, total] = await Promise.all([
      User.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      User.countDocuments(),
    ]);

    res.status(200).json(
      new ApiResponse(200, 'Users fetched successfully', {
        users,
        total,
        page,
        pages: Math.ceil(total / limit),
      })
    );
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/v1/users
 * Admin only — create a new user
 */
const createUser = async (req, res, next) => {
  try {
    const user = await userService.createUser(req);
    res.status(201).json(new ApiResponse(201, 'User created successfully', { user }));
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/v1/users/:id
 * Admin only — update an existing user
 */
const updateUser = async (req, res, next) => {
  try {
    const user = await userService.updateUser(req.params.id, req);
    res.status(200).json(new ApiResponse(200, 'User updated successfully', { user }));
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/v1/users/:id
 * Admin only — delete a user and their tasks
 */
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return next(new ApiError(404, 'User not found'));
    }

    // Prevent admin from deleting themselves
    if (user._id.toString() === req.user.id) {
      return next(new ApiError(400, 'You cannot delete your own account'));
    }

    await user.deleteOne();

    // Optionally cascade-delete tasks — uncomment in production
    // await Task.deleteMany({ userId: user._id });

    res.status(200).json(new ApiResponse(200, 'User deleted successfully', null));
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllUsers, createUser, updateUser, deleteUser };
