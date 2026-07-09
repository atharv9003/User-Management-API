'use strict';

const { validationResult } = require('express-validator');
const Task                 = require('../models/Task');
const ApiError             = require('../utils/ApiError');

/**
 * Task Service — Business Logic Layer
 *
 * Handles all task CRUD operations with:
 *   - Ownership enforcement (users can only touch their own tasks)
 *   - Admin override (admins can access any task)
 *   - Pagination support
 */

/**
 * Validates express-validator results.
 * @param {import('express').Request} req
 */
const handleValidationErrors = (req) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ApiError(422, 'Validation failed', errors.array());
  }
};

/**
 * Create a new task for the authenticated user.
 * @param {import('express').Request} req
 * @returns {Promise<Object>} task
 */
const createTask = async (req) => {
  handleValidationErrors(req);

  const { title, description, status } = req.body;

  const task = await Task.create({
    title,
    description: description || '',
    status     : status      || 'pending',
    userId     : req.user.id,
  });

  return task;
};

/**
 * Get all tasks with optional pagination and filtering.
 * Admin: sees all tasks.
 * User: sees only their own tasks.
 *
 * @param {import('express').Request} req
 * @returns {Promise<{ tasks: Object[], total: number, page: number, pages: number }>}
 */
const getAllTasks = async (req) => {
  const page   = Math.max(1, parseInt(req.query.page,  10) || 1);
  const limit  = Math.min(50, parseInt(req.query.limit, 10) || 10); // Cap at 50
  const skip   = (page - 1) * limit;
  const status = req.query.status;

  // Build query filter
  const filter = {};

  // Non-admins can only see their own tasks
  if (req.user.role !== 'admin') {
    filter.userId = req.user.id;
  }

  // Optional status filter
  if (status && ['pending', 'in-progress', 'completed'].includes(status)) {
    filter.status = status;
  }

  const [tasks, total] = await Promise.all([
    Task.find(filter)
        .populate('userId', 'name email')  // Populate owner info
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
    Task.countDocuments(filter),
  ]);

  return {
    tasks,
    total,
    page,
    pages: Math.ceil(total / limit),
  };
};

/**
 * Get a single task by ID with ownership check.
 * @param {string} taskId
 * @param {{ id: string, role: string }} currentUser
 * @returns {Promise<Object>} task
 */
const getTaskById = async (taskId, currentUser) => {
  const task = await Task.findById(taskId).populate('userId', 'name email');

  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  // Ownership check — only admin or the task owner can view
  if (currentUser.role !== 'admin' && task.userId._id.toString() !== currentUser.id) {
    throw new ApiError(403, 'Not authorized to view this task');
  }

  return task;
};

/**
 * Update a task by ID with ownership check.
 * @param {string} taskId
 * @param {import('express').Request} req
 * @returns {Promise<Object>} updated task
 */
const updateTask = async (taskId, req) => {
  handleValidationErrors(req);

  const task = await Task.findById(taskId);

  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  // Ownership check
  if (req.user.role !== 'admin' && task.userId.toString() !== req.user.id) {
    throw new ApiError(403, 'Not authorized to update this task');
  }

  const { title, description, status } = req.body;

  // Only update fields that were actually provided
  if (title       !== undefined) task.title       = title;
  if (description !== undefined) task.description = description;
  if (status      !== undefined) task.status      = status;

  await task.save(); // Triggers Mongoose validators
  return task;
};

/**
 * Delete a task by ID with ownership check.
 * @param {string} taskId
 * @param {{ id: string, role: string }} currentUser
 */
const deleteTask = async (taskId, currentUser) => {
  const task = await Task.findById(taskId);

  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  // Ownership check
  if (currentUser.role !== 'admin' && task.userId.toString() !== currentUser.id) {
    throw new ApiError(403, 'Not authorized to delete this task');
  }

  await task.deleteOne();
};

module.exports = { createTask, getAllTasks, getTaskById, updateTask, deleteTask };
