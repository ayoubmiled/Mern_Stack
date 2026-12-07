const mongoose = require('mongoose');

// [S3] Centralized MongoDB Atlas connection module (ODM layer)
async function connectDB(uri) {
  if (!uri) {
    throw new Error('MongoDB URI is missing from environment variables (.env)');
  }
  await mongoose.connect(uri, {
    autoIndex: true // builds indexes automatically (e.g. unique email) in development
  });
  console.log('MongoDB Atlas connection established successfully!');
}

module.exports = connectDB;
