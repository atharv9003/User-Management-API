'use strict';

const mongoose = require('mongoose');

/**
 * Task Schema
 *
 * Ownership: each task belongs to one user via `userId` (ObjectId ref).
 * Status flow: pending → in-progress → completed
 */
const taskSchema = new mongoose.Schema(
  {
    title: {
      type     : String,
      required : [true, 'Task title is required'],
      trim     : true,
      minlength: [3,  'Title must be at least 3 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },

    description: {
      type     : String,
      trim     : true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
      default  : '',
    },

    status: {
      type   : String,
      enum   : {
        values : ['pending', 'in-progress', 'completed'],
        message: 'Status must be pending, in-progress, or completed',
      },
      default: 'pending',
    },

    // Reference to the User who owns this task
    userId: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : 'User',
      required: [true, 'Task must belong to a user'],
      index   : true, // Index for faster user-scoped queries
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt
    toJSON    : { virtuals: true },
    toObject  : { virtuals: true },
  }
);

// ─── Compound index for efficient user-scoped pagination ──────────────────────
taskSchema.index({ userId: 1, createdAt: -1 });

// ─── Remove __v from output ───────────────────────────────────────────────────
taskSchema.set('toJSON', {
  transform: (_doc, ret) => {
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('Task', taskSchema);
