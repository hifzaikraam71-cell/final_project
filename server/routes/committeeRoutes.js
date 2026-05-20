const express = require('express');
const router = express.Router();
const Committee = require('../models/Committee');
const { protect, admin } = require('../middleware/authMiddleware');

// @desc    Get all committees
// @route   GET /api/committees
// @access  Private/Admin
router.get('/', protect, admin, async (req, res) => {
  try {
    const committees = await Committee.find({}).populate('creator', 'name email');
    res.json(committees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Create a committee
// @route   POST /api/committees
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
  try {
    const { name, monthlyAmount } = req.body;
    const committee = await Committee.create({
      name,
      monthlyAmount,
      creator: req.user._id,
    });
    res.status(201).json(committee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
