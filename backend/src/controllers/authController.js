'use strict';

const authService  = require('../services/authService');
const ApiResponse  = require('../utils/ApiResponse');

/**
 * Auth Controller — HTTP Layer
 *
 * Responsibility: parse req, call service, send res.
 * All business logic lives in authService.
 * Errors propagate to errorHandler via next(err).
 */

/**
 * POST /api/v1/auth/register
 * Public
 */
const register = async (req, res, next) => {
  try {
    const { user, token } = await authService.register(req);

    res.status(201).json(
      new ApiResponse(201, 'Registration successful', { user, token })
    );
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/v1/auth/login
 * Public
 */
const login = async (req, res, next) => {
  try {
    const { user, token } = await authService.login(req);

    res.status(200).json(
      new ApiResponse(200, 'Login successful', { user, token })
    );
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/v1/auth/me
 * Protected — requires valid JWT
 */
const getMe = async (req, res, next) => {
  try {
    const user = await authService.getMe(req.user.id);

    res.status(200).json(
      new ApiResponse(200, 'Profile fetched successfully', { user })
    );
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, getMe };
