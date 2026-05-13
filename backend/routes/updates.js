const express = require('express');
const router = express.Router();
const Update = require('../models/Update');
const { protect } = require('../middleware/auth');

// @route   POST /api/updates
// @desc    Submit daily update
router.post('/', protect, async (req, res) => {
  try {
    if (!req.user.teamId) {
      return res.status(400).json({ success: false, message: 'You must be in a team to submit an update' });
    }

    const { yesterday, today, blockers } = req.body;
    const today_date = new Date().toISOString().split('T')[0];
    const teamId = req.user.teamId._id || req.user.teamId;

    // Check if already submitted today
    const existing = await Update.findOne({
      userId: req.user._id,
      date: today_date
    });

    if (existing) {
      // Update existing
      existing.yesterday = yesterday;
      existing.today = today;
      existing.blockers = blockers || '';
      await existing.save();
      const populated = await existing.populate('userId', 'name email role');
      return res.json({ success: true, update: populated, message: 'Update modified' });
    }

    const update = await Update.create({
      userId: req.user._id,
      teamId,
      date: today_date,
      yesterday,
      today,
      blockers: blockers || ''
    });

    await update.populate('userId', 'name email role');

    res.status(201).json({ success: true, update });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// @route   GET /api/updates/my
// @desc    Get current user's update history
router.get('/my', protect, async (req, res) => {
  try {
    const updates = await Update.find({ userId: req.user._id })
      .sort({ date: -1 })
      .limit(30);

    res.json({ success: true, updates });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// @route   GET /api/updates/today
// @desc    Get my update for today
router.get('/today', protect, async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const update = await Update.findOne({ userId: req.user._id, date: today });
    res.json({ success: true, update });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// @route   GET /api/updates/team
// @desc    Get team feed (all members' updates)
router.get('/team', protect, async (req, res) => {
  try {
    if (!req.user.teamId) {
      return res.status(400).json({ success: false, message: 'You are not in a team' });
    }

    const teamId = req.user.teamId._id || req.user.teamId;
    const { days = 7 } = req.query;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    const startDateStr = startDate.toISOString().split('T')[0];

    const updates = await Update.find({
      teamId,
      date: { $gte: startDateStr }
    })
      .populate('userId', 'name email role')
      .sort({ date: -1, createdAt: -1 });

    // Group by date
    const grouped = updates.reduce((acc, update) => {
      if (!acc[update.date]) acc[update.date] = [];
      acc[update.date].push(update);
      return acc;
    }, {});

    res.json({ success: true, updates: grouped, total: updates.length });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// @route   GET /api/updates/blockers
// @desc    Get all active blockers in the team
router.get('/blockers', protect, async (req, res) => {
  try {
    if (!req.user.teamId) {
      return res.status(400).json({ success: false, message: 'You are not in a team' });
    }

    const teamId = req.user.teamId._id || req.user.teamId;

    // Get last 3 days blockers
    const threeDaysAgo = new Date();
    threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);
    const startDate = threeDaysAgo.toISOString().split('T')[0];

    const blockers = await Update.find({
      teamId,
      hasBlocker: true,
      date: { $gte: startDate }
    })
      .populate('userId', 'name email')
      .sort({ date: -1 });

    res.json({ success: true, blockers });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// @route   GET /api/updates/stats
// @desc    Get team stats
router.get('/stats', protect, async (req, res) => {
  try {
    if (!req.user.teamId) {
      return res.status(400).json({ success: false, message: 'You are not in a team' });
    }

    const teamId = req.user.teamId._id || req.user.teamId;
    const today = new Date().toISOString().split('T')[0];

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const weekStart = sevenDaysAgo.toISOString().split('T')[0];

    const [todayCount, weekCount, blockerCount] = await Promise.all([
      Update.countDocuments({ teamId, date: today }),
      Update.countDocuments({ teamId, date: { $gte: weekStart } }),
      Update.countDocuments({ teamId, hasBlocker: true, date: { $gte: weekStart } })
    ]);

    res.json({
      success: true,
      stats: {
        todayUpdates: todayCount,
        weekUpdates: weekCount,
        activeBlockers: blockerCount
      }
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

module.exports = router;
