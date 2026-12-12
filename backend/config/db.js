import mongoose from 'mongoose';
import { config } from './env.js';

let isConnected = false;
let connectionPromise = null;

export async function connectDB() {
  if (isConnected && mongoose.connection.readyState === 1) {
    return;
  }

  if (connectionPromise) {
    return connectionPromise;
  }

  const uri = config.mongodbUri;
  if (!uri) {
    console.error('❌ MONGODB_URI is not defined in environment variables.');
    return;
  }

  connectionPromise = mongoose
    .connect(uri, {
      serverSelectionTimeoutMS: 10000
    })
    .then((conn) => {
      isConnected = true;
      console.log(`🍃 MongoDB Connected: ${conn.connection.host} / ${conn.connection.name} ✅`);
      return conn;
    })
    .catch((err) => {
      isConnected = false;
      connectionPromise = null;
      console.error('❌ MongoDB Connection Error:', err.message);
    });

  return connectionPromise;
}

mongoose.connection.on('disconnected', () => {
  isConnected = false;
  connectionPromise = null;
  console.warn('⚠️ MongoDB disconnected.');
});

mongoose.connection.on('error', (err) => {
  isConnected = false;
  connectionPromise = null;
  console.error('❌ MongoDB error event:', err.message);
});
