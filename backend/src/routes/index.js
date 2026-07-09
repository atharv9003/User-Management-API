'use strict';

const { Router } = require('express');
const authRoutes  = require('./authRoutes');
const taskRoutes  = require('./taskRoutes');
const userRoutes  = require('./userRoutes');

const router = Router();

/**
 * API Route Aggregator
 *
 * All routes are versioned under /api/v1/ (set in server.js).
 * Adding a new resource = add one line here + create its router file.
 */
router.use('/auth',  authRoutes);
router.use('/tasks', taskRoutes);
router.use('/users', userRoutes);

module.exports = router;
