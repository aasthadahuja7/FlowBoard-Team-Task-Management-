const express = require('express');
const router = express.Router();
const CheckIn = require('../models/CheckIn');
const { protect } = require('../middleware/auth');

// @route   GET /api/checkins
// @desc    Get latest team check-ins
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const checkIns = await CheckIn.find({})
      .populate('user', 'name email role jobTitle avatar status')
      .sort({ createdAt: -1 })
      .limit(10); // get last 10 updates

    res.json(checkIns);
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving check-ins', error: error.message });
  }
});

// @route   POST /api/checkins
// @desc    Create a check-in update
// @access  Private
router.post('/', protect, async (req, res) => {
  const { content, status } = req.body;

  if (!content) {
    return res.status(400).json({ message: 'Check-in content is required' });
  }

  try {
    const checkIn = await CheckIn.create({
      user: req.user._id,
      content,
      status: status || 'in-progress'
    });

    const populatedCheckIn = await CheckIn.findById(checkIn._id)
      .populate('user', 'name email role jobTitle avatar status');

    res.status(201).json(populatedCheckIn);
  } catch (error) {
    res.status(500).json({ message: 'Server error creating check-in', error: error.message });
  }
});

module.exports = router;
