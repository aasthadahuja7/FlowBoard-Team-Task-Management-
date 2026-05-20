const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const { protect } = require('../middleware/auth');

// @route   GET /api/messages
// @desc    Get latest team conversations
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const messages = await Message.find({})
      .populate('user', 'name email role jobTitle avatar status')
      .sort({ createdAt: -1 })
      .limit(15); // get last 15 messages

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving messages', error: error.message });
  }
});

// @route   POST /api/messages
// @desc    Post a team message
// @access  Private
router.post('/', protect, async (req, res) => {
  const { content, tags } = req.body;

  if (!content) {
    return res.status(400).json({ message: 'Message content is required' });
  }

  try {
    const message = await Message.create({
      user: req.user._id,
      content,
      tags: tags || []
    });

    const populatedMessage = await Message.findById(message._id)
      .populate('user', 'name email role jobTitle avatar status');

    res.status(201).json(populatedMessage);
  } catch (error) {
    res.status(500).json({ message: 'Server error creating message', error: error.message });
  }
});

module.exports = router;
