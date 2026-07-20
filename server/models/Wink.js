const mongoose = require('mongoose');

const winkSchema = new mongoose.Schema(
  {
    senderId: {
      type: String,
      required: true,
      trim: true
    },
    receiverId: {
      type: String,
      required: true,
      trim: true
    },
    message: {
      type: String,
      trim: true,
      default: 'Sent you a sophisticated wink.'
    },
    status: {
      type: String,
      required: true,
      enum: ['pending', 'accepted', 'declined'],
      default: 'pending'
    },
    timestamp: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

// Indexes for rapid luxury communication retrieval
winkSchema.index({ senderId: 1 });
winkSchema.index({ receiverId: 1 });

module.exports = mongoose.model('Wink', winkSchema);