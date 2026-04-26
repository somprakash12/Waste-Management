// ============================================================
//  server/routes/reports.js  –  Waste Report Routes
// ============================================================

const express = require('express');
const router  = express.Router();
const Report  = require('../models/Report');
const { protect, adminOnly } = require('../middleware/auth');
const upload  = require('../middleware/upload');

// ──────────────────────────────────────────────────────────
// POST /api/reports  –  Submit a new waste report
//   * Protected: only logged-in users
//   * Accepts an optional image upload (field name: "image")
// ──────────────────────────────────────────────────────────
router.post('/', protect, upload.single('image'), async (req, res) => {
  try {
    const { wasteType, location, description } = req.body;

    if (!wasteType || !location) {
      return res.status(400).json({ message: 'Waste type and location are required' });
    }

    // If an image was uploaded, build the URL path
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : '';

    const report = await Report.create({
      user:        req.user._id,
      userName:    req.user.name,
      wasteType,
      location,
      description: description || '',
      imageUrl
    });

    res.status(201).json({ message: 'Report submitted successfully!', report });

  } catch (error) {
    console.error('Submit report error:', error);
    res.status(500).json({ message: 'Server error while submitting report' });
  }
});

// ──────────────────────────────────────────────────────────
// GET /api/reports/my  –  Get all reports by the logged-in user
// ──────────────────────────────────────────────────────────
router.get('/my', protect, async (req, res) => {
  try {
    // fetch reports belonging to the current user, newest first
    const reports = await Report.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    console.error('Fetch my reports error:', error);
    res.status(500).json({ message: 'Server error while fetching your reports' });
  }
});

// ──────────────────────────────────────────────────────────
// GET /api/reports  –  Get ALL reports  (Admin only)
// ──────────────────────────────────────────────────────────
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    // Optional filter by status: /api/reports?status=Pending
    const filter = {};
    if (req.query.status) filter.status = req.query.status;

    const reports = await Report.find(filter).sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    console.error('Fetch all reports error:', error);
    res.status(500).json({ message: 'Server error while fetching reports' });
  }
});

// ──────────────────────────────────────────────────────────
// GET /api/reports/stats  –  Summary statistics  (Admin only)
// ──────────────────────────────────────────────────────────
router.get('/stats', protect, adminOnly, async (req, res) => {
  try {
    const total      = await Report.countDocuments();
    const pending    = await Report.countDocuments({ status: 'Pending' });
    const inProgress = await Report.countDocuments({ status: 'In Progress' });
    const completed  = await Report.countDocuments({ status: 'Completed' });

    res.json({ total, pending, inProgress, completed });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ message: 'Server error while fetching stats' });
  }
});

// ──────────────────────────────────────────────────────────
// GET /api/reports/:id  –  Get a single report by ID
// ──────────────────────────────────────────────────────────
router.get('/:id', protect, async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    // Users can only view their own reports; admins can view all
    if (req.user.role !== 'admin' && report.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to view this report' });
    }

    res.json(report);
  } catch (error) {
    console.error('Fetch report error:', error);
    res.status(500).json({ message: 'Server error while fetching report' });
  }
});

// ──────────────────────────────────────────────────────────
// PATCH /api/reports/:id/status  –  Update report status (Admin only)
// ──────────────────────────────────────────────────────────
router.patch('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const { status, adminNote } = req.body;
    const allowedStatuses = ['Pending', 'In Progress', 'Completed'];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const report = await Report.findByIdAndUpdate(
      req.params.id,
      { status, adminNote: adminNote || '', updatedAt: Date.now() },
      { new: true }    // Return the updated document
    );

    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    res.json({ message: 'Status updated successfully!', report });

  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({ message: 'Server error while updating status' });
  }
});

// ──────────────────────────────────────────────────────────
// DELETE /api/reports/:id  –  Delete a report  (Admin only)
// ──────────────────────────────────────────────────────────
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const report = await Report.findByIdAndDelete(req.params.id);

    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    res.json({ message: 'Report deleted successfully!' });
  } catch (error) {
    console.error('Delete report error:', error);
    res.status(500).json({ message: 'Server error while deleting report' });
  }
});

module.exports = router;
