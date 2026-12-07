const mongoose = require('mongoose');

// [S3] Article schema: 1:N relationship with User through an ObjectId reference
// [S7 Challenge 2] optional "category" field powering the instant filter UI
const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true
    },
    content: {
      type: String,
      required: [true, 'Content is required']
    },
    category: {
      type: String,
      trim: true,
      default: 'General'
    },
    // Each article stores the _id of its author (User collection)
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Author (authorId) is required']
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Article', articleSchema);
