const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Committee = require('../models/Committee');
const { protect, admin } = require('../middleware/authMiddleware');

// @desc    Get dashboard stats
// @route   GET /api/stats
// @access  Private/Admin
router.get('/', protect, admin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const activeCommittees = await Committee.countDocuments({ status: 'Active' });
    const committees = await Committee.find({});
    
    const totalCapital = committees.reduce((acc, curr) => acc + (curr.monthlyAmount * curr.membersCount), 0);
    
    res.json({
      totalUsers,
      activeCommittees,
      totalCapital,
      openReports: 12 // Dummy data for now
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
