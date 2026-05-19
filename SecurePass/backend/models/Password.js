const mongoose = require('mongoose');

const passwordSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    websiteName: {
      type: String,
      required: [true, 'Please add a website or app name'],
    },
    websiteUrl: {
      type: String,
      required: false,
    },
    username: {
      type: String,
      required: [true, 'Please add a username or email'],
    },
    password: {
      type: String,
      required: [true, 'Please add a password'],
    },
    category: {
      type: String,
      default: 'General',
    },
    notes: {
      type: String,
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Password', passwordSchema);
