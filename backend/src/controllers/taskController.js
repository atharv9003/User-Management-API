'use strict';

const taskService = require('../services/taskService');
const ApiResponse = require('../utils/ApiResponse');

/**
 * Task Controller — HTTP Layer
 *
 * Thin layer: parse req → call service → send standardized response.
 * All business logic and ownership checks live in taskService.
 */

/**
 * POST /api/v1/tasks
 * Protected — any authenticated user
 */
const createTask = async (req, res, next) => {
  try {
    const task = await taskService.createTask(req);
    res.status(201).json(new ApiResponse(201, 'Task created successfully', { task }));
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/v1/tasks
 * Protected — user sees own tasks; admin sees all
 * Query params: ?page=1&limit=10&status=pending
 */
const getAllTasks = async (req, res, next) => {
  try {
    const result = await taskService.getAllTasks(req);
    res.status(200).json(new ApiResponse(200, 'Tasks fetched successfully', result));
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/v1/tasks/:id
 * Protected — owner or admin
 */
const getTaskById = async (req, res, next) => {
  try {
    const task = await taskService.getTaskById(req.params.id, req.user);
    res.status(200).json(new ApiResponse(200, 'Task fetched successfully', { task }));
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/v1/tasks/:id
 * Protected — owner or admin
 */
const updateTask = async (req, res, next) => {
  try {
    const task = await taskService.updateTask(req.params.id, req);
    res.status(200).json(new ApiResponse(200, 'Task updated successfully', { task }));
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/v1/tasks/:id
 * Protected — owner or admin
 */
const deleteTask = async (req, res, next) => {
  try {
    await taskService.deleteTask(req.params.id, req.user);
    res.status(200).json(new ApiResponse(200, 'Task deleted successfully', null));
  } catch (err) {
    next(err);
  }
};

module.exports = { createTask, getAllTasks, getTaskById, updateTask, deleteTask };
