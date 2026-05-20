const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const Project = require('../models/Project');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/tasks
// @desc    Get all tasks
// @access  Private
router.get('/', protect, async (req, res) => {
  const { projectId, assigneeId, status } = req.query;
  
  let query = {};

  try {
    // If a specific project is selected, verify membership or ownership
    if (projectId) {
      query.project = projectId;
    } else {
      // Find all projects where the user is either owner or member
      const userProjects = await Project.find({
        $or: [
          { owner: req.user._id },
          { members: req.user._id }
        ]
      });
      const projectIds = userProjects.map(p => p._id);
      query.project = { $in: projectIds };
    }

    if (assigneeId) {
      query.assignee = assigneeId;
    }

    if (status) {
      query.status = status;
    }

    const tasks = await Task.find(query)
      .populate('project', 'name description')
      .populate('assignee', 'name email role jobTitle avatar status')
      .populate('creator', 'name email role jobTitle avatar')
      .sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving tasks', error: error.message });
  }
});

// @route   POST /api/tasks
// @desc    Create a new task
// @access  Private (Admin only)
router.post('/', protect, authorize('Admin'), async (req, res) => {
  const { title, description, project, assignee, priority, dueDate } = req.body;

  if (!title || !project || !assignee || !dueDate) {
    return res.status(400).json({ message: 'Please provide title, project, assignee, and due date' });
  }

  try {
    // Verify project exists and requester is owner or member
    const projectDoc = await Project.findById(project);
    if (!projectDoc) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const task = await Task.create({
      title,
      description,
      project,
      assignee,
      creator: req.user._id,
      priority: priority || 'Medium',
      dueDate,
      status: 'Not started'
    });

    const populatedTask = await Task.findById(task._id)
      .populate('project', 'name description')
      .populate('assignee', 'name email role jobTitle avatar status')
      .populate('creator', 'name email role jobTitle avatar');

    res.status(201).json(populatedTask);
  } catch (error) {
    res.status(500).json({ message: 'Server error creating task', error: error.message });
  }
});

// @route   PATCH /api/tasks/:id
// @desc    Update a task (Admin full access, Member can only update status)
// @access  Private
router.patch('/:id', protect, async (req, res) => {
  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Role-based editing rules:
    if (req.user.role === 'Admin') {
      // Admin has full modification powers
      const { title, description, assignee, priority, status, dueDate } = req.body;

      if (title) task.title = title;
      if (description !== undefined) task.description = description;
      if (assignee) task.assignee = assignee;
      if (priority) task.priority = priority;
      if (status) task.status = status;
      if (dueDate) task.dueDate = dueDate;
    } else {
      // Member can ONLY update status
      const { status } = req.body;

      // Verify that this task is actually assigned to the logged-in member
      if (task.assignee.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: 'You can only update tasks assigned to you' });
      }

      if (status) {
        if (!['Not started', 'in-progress', 'Completed'].includes(status)) {
          return res.status(400).json({ message: 'Invalid task status' });
        }
        task.status = status;
      }
    }

    await task.save();

    const populatedTask = await Task.findById(task._id)
      .populate('project', 'name description')
      .populate('assignee', 'name email role jobTitle avatar status')
      .populate('creator', 'name email role jobTitle avatar');

    res.json(populatedTask);
  } catch (error) {
    res.status(500).json({ message: 'Server error updating task', error: error.message });
  }
});

// @route   DELETE /api/tasks/:id
// @desc    Delete a task
// @access  Private (Admin only)
router.delete('/:id', protect, authorize('Admin'), async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: 'Task deleted successfully', taskId: req.params.id });
  } catch (error) {
    res.status(500).json({ message: 'Server error deleting task', error: error.message });
  }
});

module.exports = router;
