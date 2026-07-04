const express = require('express');
const Visitor = require('../models/Visitor');
const { protect } = require('../middleware/auth');

const router = express.Router();

// All visitor routes require login
router.use(protect);

// @route   POST /api/visitors
// @desc    Check in a new visitor
router.post('/', async (req, res) => {
  try {
    const { name, phone, email, purpose, hostName, department } = req.body;

    if (!name || !phone || !purpose) {
      return res.status(400).json({ message: 'Name, phone, and purpose are required' });
    }

    const visitor = await Visitor.create({
      name,
      phone,
      email,
      purpose,
      hostName,
      department,
      createdBy: req.user._id
    });

    res.status(201).json(visitor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/visitors
// @desc    Get all visitors (supports ?status=checked-in and ?date=YYYY-MM-DD filters)
router.get('/', async (req, res) => {
  try {
    const filter = {};

    if (req.query.status) {
      filter.status = req.query.status;
    }

    if (req.query.date) {
      const start = new Date(req.query.date);
      const end = new Date(req.query.date);
      end.setDate(end.getDate() + 1);
      filter.checkInTime = { $gte: start, $lt: end };
    }

    const visitors = await Visitor.find(filter).sort({ checkInTime: -1 });
    res.json(visitors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/visitors/:id
// @desc    Get single visitor by ID
router.get('/:id', async (req, res) => {
  try {
    const visitor = await Visitor.findById(req.params.id);
    if (!visitor) {
      return res.status(404).json({ message: 'Visitor not found' });
    }
    res.json(visitor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/visitors/:id/checkout
// @desc    Mark a visitor as checked out
router.put('/:id/checkout', async (req, res) => {
  try {
    const visitor = await Visitor.findById(req.params.id);
    if (!visitor) {
      return res.status(404).json({ message: 'Visitor not found' });
    }

    if (visitor.status === 'checked-out') {
      return res.status(400).json({ message: 'Visitor already checked out' });
    }

    visitor.checkOutTime = new Date();
    visitor.status = 'checked-out';
    await visitor.save();

    res.json(visitor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/visitors/:id
// @desc    Update visitor details
router.put('/:id', async (req, res) => {
  try {
    const visitor = await Visitor.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!visitor) {
      return res.status(404).json({ message: 'Visitor not found' });
    }
    res.json(visitor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/visitors/:id
// @desc    Delete a visitor record
router.delete('/:id', async (req, res) => {
  try {
    const visitor = await Visitor.findByIdAndDelete(req.params.id);
    if (!visitor) {
      return res.status(404).json({ message: 'Visitor not found' });
    }
    res.json({ message: 'Visitor record deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
