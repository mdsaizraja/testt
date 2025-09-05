
import mongoose from 'mongoose';

export const connectDB = async (mongo_uri) => {
  try {
    await mongoose.connect(mongo_uri);
    console.log('database connection established.');
  } catch (err) {
    console.error('database connection error.', err);
    process.exit(1);
  }
};
