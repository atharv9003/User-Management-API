'use strict';

const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');
const jwt      = require('jsonwebtoken');

/**
 * User Schema
 *
 * Roles:
 *   - "user"  → can only access their own tasks
 *   - "admin" → can access and manage all resources
 */
const userSchema = new mongoose.Schema(
  {
    name: {
      type    : String,
      required: [true, 'Name is required'],
      trim    : true,
      minlength: [2,  'Name must be at least 2 characters'],
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },

    email: {
      type    : String,
      required: [true, 'Email is required'],
      unique  : true,
      lowercase: true,
      trim    : true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'Please provide a valid email address',
      ],
    },

    password: {
      type    : String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters'],
      select  : false, // Never return password in queries by default
    },

    role: {
      type   : String,
      enum   : { values: ['user', 'admin'], message: 'Role must be either user or admin' },
      default: 'user',
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt automatically
  }
);

// ─── Pre-save Hook: Hash password before saving ────────────────────────────────
userSchema.pre('save', async function (next) {
  // Only hash if the password field was actually modified
  if (!this.isModified('password')) return next();

  // Salt rounds: 12 is the production standard (higher = slower = more secure)
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// ─── Instance Method: Compare plain password with hashed ──────────────────────
userSchema.methods.comparePassword = async function (candidatePassword) {
  // `this.password` is only available when explicitly selected (+password)
  return bcrypt.compare(candidatePassword, this.password);
};

// ─── Instance Method: Generate signed JWT ─────────────────────────────────────
userSchema.methods.generateAuthToken = function () {
  return jwt.sign(
    { id: this._id, role: this.role },         // Payload — keep minimal
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

// ─── Remove password from JSON output ─────────────────────────────────────────
userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  delete obj.__v;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
