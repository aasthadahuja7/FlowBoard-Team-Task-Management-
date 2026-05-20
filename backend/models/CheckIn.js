const mongoose = require('mongoose');

const checkInSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  content: {
    type: String,
    required: [true, 'Check-in content is required'],
    trim: true,
    maxlength: [300, 'Content cannot exceed 300 characters']
  },
  status: {
    type: String,
    enum: ['Not started', 'in-progress', 'Completed'],
    default: 'in-progress'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('CheckIn', checkInSchema);
