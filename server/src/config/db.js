import mongoose from 'mongoose';
import { env } from './env.js';

mongoose.set('strictQuery', true);

export const dbReady = () => mongoose.connection.readyState === 1;

/** Connects to MongoDB. Never throws: the API keeps serving bundled seed data if the DB is unreachable. */
export async function connectDb() {
  if (!env.mongoUri) {
    console.warn('[db] MONGODB_URI not set. Running without a database (read-only seed data, inquiries not stored).');
    return false;
  }
  try {
    await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 5000 });
    console.log('[db] MongoDB connected');
    return true;
  } catch (err) {
    console.error('[db] MongoDB connection failed:', err.message);
    return false;
  }
}
