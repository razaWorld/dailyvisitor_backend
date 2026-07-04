const mongoose = require('mongoose');

const visitorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Visitor name is required'],
      trim: true
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true
    },
    email: {
      type: String,
      trim: true,
      lowercase: true
    },
    purpose: {
      type: String,
      required: [true, 'Purpose of visit is required'],
      trim: true
    },
    hostName: {
      type: String,
      trim: true
    },
    department: {
      type: String,
      trim: true
    },
    checkInTime: {
      type: Date,
      default: Date.now
    },
    checkOutTime: {
      type: Date,
      default: null
    },
    status: {
      type: String,
      enum: ['checked-in', 'checked-out'],
      default: 'checked-in'
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Visitor', visitorSchema);
