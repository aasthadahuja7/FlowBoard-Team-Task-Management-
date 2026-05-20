const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Project = require('../models/Project');
const { protect } = require('../middleware/auth');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'flowboard_secret_key_123', {
    expiresIn: '30d'
  });
};

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', async (req, res) => {
  const { name, email, password, role, jobTitle, avatar } = req.body;

  try {
    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Create new user
    const user = await User.create({
      name,
      email,
      password,
      role: role || 'Member',
      jobTitle: jobTitle || 'Team Member',
      avatar: avatar || 'avatar-1',
      status: 'Online'
    });

    if (user) {
      // Auto-create a default workspace project if none exists yet
      const projectExists = await Project.findOne({});
      if (!projectExists) {
        await Project.create({
          name: 'Primary Workspace',
          description: 'Initial workspace for task collaboration and project tracking.',
          owner: user._id,
          members: [user._id]
        });
      } else {
        // Link new members to the existing primary workspace project
        if (!projectExists.members.includes(user._id)) {
          projectExists.members.push(user._id);
          await projectExists.save();
        }
      }

      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        jobTitle: user.jobTitle,
        avatar: user.avatar,
        status: user.status,
        token: generateToken(user._id)
      });
    } else {
      res.status(400).json({ message: 'Invalid user data provided' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error during registration', error: error.message });
  }
});

// @route   POST /api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    // Find user by email
    const user = await User.findOne({ email });

    // Validate email and password
    if (user && (await user.comparePassword(password))) {
      // Update status to online upon login
      user.status = 'Online';
      await user.save();

      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        jobTitle: user.jobTitle,
        avatar: user.avatar,
        status: user.status,
        token: generateToken(user._id)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error during login', error: error.message });
  }
});

// @route   GET /api/auth/me
// @desc    Get current user profile
// @access  Private
router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving profile', error: error.message });
  }
});

// @route   GET /api/auth/users
// @desc    Get all users (for team management)
// @access  Private
router.get('/users', protect, async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving user list', error: error.message });
  }
});

// @route   POST /api/auth/status
// @desc    Update user status
// @access  Private
router.post('/status', protect, async (req, res) => {
  const { status } = req.body;
  if (!['Online', 'Away', 'Offline'].includes(status)) {
    return res.status(400).json({ message: 'Invalid status value' });
  }

  try {
    const user = await User.findById(req.user._id);
    if (user) {
      user.status = status;
      await user.save();
      res.json({ status: user.status });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error updating status', error: error.message });
  }
});

module.exports = router;
