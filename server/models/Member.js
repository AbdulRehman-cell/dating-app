const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true
    },
    age: {
      type: Number,
      required: [true, 'Age is required'],
      min: [18, 'Must be at least 18 years of age']
    },
    gender: {
      type: String,
      required: [true, 'Gender identification is required'],
      trim: true
    },
    occupation: {
      type: String,
      required: [true, 'Premium occupation/status is required'],
      trim: true
    },
    netWorth: {
      type: String,
      required: [true, 'Net worth level is required'],
      trim: true
    },
    bio: {
      type: String,
      required: [true, 'A sophisticated biography is required'],
      trim: true
    },
    avatarUrl: {
      type: String,
      default: 'https://picsum.photos/800/500?random=1',
      trim: true
    },
    location: {
      type: String,
      required: [true, 'Exclusive primary location is required'],
      trim: true
    },
    isFeatured: {
      type: Boolean,
      default: false
    },
    hobbies: {
      type: String,
      required: [true, 'Elite interests and hobbies are required'],
      trim: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Member', memberSchema);