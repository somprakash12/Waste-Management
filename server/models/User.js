// ============================================================
//  server/models/User.js  –  Mongoose schema for Users
// ============================================================

const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

// Define the User schema (structure of the user document in MongoDB)
const userSchema = new mongoose.Schema({

  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },

  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,            // No two users can have the same email
    lowercase: true,
    trim: true
  },

  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6
  },

  // Role: 'user' for normal citizens, 'admin' for municipality staff
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

// ──────────────────────────────────────────────────────────
// PRE-SAVE HOOK: Hash password before saving to DB
// ──────────────────────────────────────────────────────────
userSchema.pre('save', async function (next) {
  // Only hash if password was changed (or is new)
  if (!this.isModified('password')) return next();

  // bcrypt salt rounds = 10 (higher = more secure but slower)
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// ──────────────────────────────────────────────────────────
// INSTANCE METHOD: Compare entered password with hashed one
// ──────────────────────────────────────────────────────────
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
