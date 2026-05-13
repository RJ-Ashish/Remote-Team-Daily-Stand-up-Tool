const mongoose = require('mongoose');

const updateSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  teamId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Team',
    required: true
  },
  date: {
    type: String, // YYYY-MM-DD format
    required: true
  },
  yesterday: {
    type: String,
    required: [true, 'Yesterday field is required'],
    trim: true
  },
  today: {
    type: String,
    required: [true, 'Today field is required'],
    trim: true
  },
  blockers: {
    type: String,
    default: '',
    trim: true
  },
  hasBlocker: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Auto-set hasBlocker flag
updateSchema.pre('save', function (next) {
  const blockerKeywords = ['blocked', 'waiting', 'issue', 'problem', 'stuck', 'need', 'help'];
  const text = this.blockers.toLowerCase();
  this.hasBlocker = this.blockers.trim() !== '' &&
    this.blockers.trim().toLowerCase() !== 'none' &&
    this.blockers.trim().toLowerCase() !== 'no blockers' &&
    this.blockers.trim().toLowerCase() !== 'nil' &&
    this.blockers.trim().length > 3;
  next();
});

module.exports = mongoose.model('Update', updateSchema);
