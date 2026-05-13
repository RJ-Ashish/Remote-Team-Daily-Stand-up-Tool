const express = require('express');
const router = express.Router();
const Team = require('../models/Team');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// @route   POST /api/teams/create
// @desc    Create a new team (becomes manager)
router.post('/create', protect, async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: 'Team name is required' });
    }

    // Generate unique code
    let code;
    let isUnique = false;
    while (!isUnique) {
      code = Team.generateCode();
      const existing = await Team.findOne({ code });
      if (!existing) isUnique = true;
    }

    const team = await Team.create({
      name,
      code,
      createdBy: req.user._id
    });

    // Update user's team and make them manager
    await User.findByIdAndUpdate(req.user._id, {
      teamId: team._id,
      role: 'manager'
    });

    res.status(201).json({ success: true, team });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// @route   POST /api/teams/join
// @desc    Join a team by code
router.post('/join', protect, async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ success: false, message: 'Team code is required' });
    }

    const team = await Team.findOne({ code: code.toUpperCase() });
    if (!team) {
      return res.status(404).json({ success: false, message: 'Team not found. Check the code and try again.' });
    }

    if (req.user.teamId) {
      return res.status(400).json({ success: false, message: 'You are already in a team. Leave first to join another.' });
    }

    await User.findByIdAndUpdate(req.user._id, {
      teamId: team._id,
      role: 'member'
    });

    res.json({ success: true, team });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// @route   GET /api/teams/members
// @desc    Get all team members
router.get('/members', protect, async (req, res) => {
  try {
    if (!req.user.teamId) {
      return res.status(400).json({ success: false, message: 'You are not in a team' });
    }

    const members = await User.find({ teamId: req.user.teamId._id || req.user.teamId })
      .select('name email role createdAt');

    res.json({ success: true, members });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// @route   POST /api/teams/leave
// @desc    Leave current team
router.post('/leave', protect, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user._id, {
      teamId: null,
      role: 'member'
    });
    res.json({ success: true, message: 'Left team successfully' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

module.exports = router;
