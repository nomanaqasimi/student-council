import mongoose from 'mongoose';

/**
 * Connect to MongoDB via Mongoose.
 * Uses a 5s server selection timeout so startup never hangs indefinitely.
 */
export const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/student_counselling_db';

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`);
    return true;
  } catch (error) {
    console.warn(`[Database] MongoDB connection failed: ${error.message}`);
    console.info('[Database] Ensure MongoDB is running or update MONGO_URI in .env.');
    return false;
  }
};

export const isDatabaseConnected = () => mongoose.connection.readyState === 1;
