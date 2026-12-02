const mongoose = require('mongoose');

let connectionPromise;

const connectDB = async () => {
  const uri = process.env.MONGODB_URI ||
    (process.env.NODE_ENV === 'production' ? '' : 'mongodb://localhost:27017/indoor_navigation');

  if (!uri) {
    throw new Error('MONGODB_URI is required in production.');
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    }).then((conn) => {
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      return conn;
    }).catch((error) => {
      connectionPromise = undefined;
      console.error(`Database connection error: ${error.message}`);
      throw error;
    });
  }

  return connectionPromise;
};

module.exports = connectDB;
