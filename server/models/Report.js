// ============================================================
//  server/models/Report.js  –  Mongoose schema for Waste Reports
// ============================================================

const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({

  // Which user submitted this report
  user: {
    type: mongoose.Schema.Types.ObjectId, // References the User document
    ref: 'User',
    required: true
  },

  // Name of the user (stored for easy display without populating)
  userName: {
    type: String,
    required: true
  },

  // Type of waste: Dry, Wet, Hazardous, etc.
  wasteType: {
    type: String,
    enum: ['Dry Waste', 'Wet Waste', 'Hazardous Waste', 'Medical Waste', 'E-Waste', 'Other'],
    required: [true, 'Waste type is required']
  },

  // Location where waste is present
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true
  },

  // Optional description by the user
  description: {
    type: String,
    trim: true,
    default: ''
  },

  // Path to uploaded image file (stored on the server)
  imageUrl: {
    type: String,
    default: ''
  },

  // Current status of the complaint
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Completed'],
    default: 'Pending'        // All new reports start as Pending
  },

  // Admin notes when updating status
  adminNote: {
    type: String,
    default: ''
  },

  createdAt: {
    type: Date,
    default: Date.now
  },

  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update 'updatedAt' automatically before each save
reportSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Report', reportSchema);
