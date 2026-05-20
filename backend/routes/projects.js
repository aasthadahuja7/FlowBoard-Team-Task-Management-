const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/projects
// @desc    Get all projects for current user
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    // Return projects where user is either owner or member
    const projects = await Project.find({
      $or: [
        { owner: req.user._id },
        { members: req.user._id }
      ]
    }).populate('owner', 'name email role jobTitle avatar')
      .populate('members', 'name email role jobTitle avatar status');

    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving projects', error: error.message });
  }
});

// @route   POST /api/projects
// @desc    Create a new project
// @access  Private (Admin only)
router.post('/', protect, authorize('Admin'), async (req, res) => {
  const { name, description, members } = req.body;

  if (!name) {
    return res.status(400).json({ message: 'Project name is required' });
  }

  try {
    // Project owner is the logged in Admin
    const project = await Project.create({
      name,
      description,
      owner: req.user._id,
      members: members || []
    });

    const populatedProject = await Project.findById(project._id)
      .populate('owner', 'name email role jobTitle avatar')
      .populate('members', 'name email role jobTitle avatar status');

    res.status(201).json(populatedProject);
  } catch (error) {
    res.status(500).json({ message: 'Server error creating project', error: error.message });
  }
});

// @route   POST /api/projects/:id/members
// @desc    Add member to project
// @access  Private (Admin only)
router.post('/:id/members', protect, authorize('Admin'), async (req, res) => {
  const { userId } = req.body;

  if (!userId) {
    return res.status(400).json({ message: 'User ID is required' });
  }

  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Verify requesting user is owner
    if (project.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to add members to this project' });
    }

    // Check if user is already a member
    if (project.members.includes(userId)) {
      return res.status(400).json({ message: 'User is already a member of this project' });
    }

    project.members.push(userId);
    await project.save();

    const populatedProject = await Project.findById(project._id)
      .populate('owner', 'name email role jobTitle avatar')
      .populate('members', 'name email role jobTitle avatar status');

    res.json(populatedProject);
  } catch (error) {
    res.status(500).json({ message: 'Server error adding member', error: error.message });
  }
});

module.exports = router;
