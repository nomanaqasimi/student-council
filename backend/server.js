
import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import { connectDB } from './config/db.js';
import { seedAdminAccount } from './config/seedAdmin.js';

const PORT = process.env.PORT || 5000;

let server;

const startServer = async () => {
  try {
    await connectDB();
    await seedAdminAccount();

    server = app.listen(PORT, () => {
      console.log('==========================================');
      console.log(' Student Counselling Portal API');
      console.log(` Mode: ${process.env.NODE_ENV || 'development'}`);
      console.log(` Port: ${PORT}`);
      console.log(` Health: http://localhost:${PORT}/api/v1/health`);
      console.log('==========================================');
    });

    server.on('error', (error) => {
      console.error('[Server Error]', error.message);
      process.exit(1);
    });

  } catch (error) {
    console.error('[Startup Error]', error.message);
    process.exit(1);
  }
};

const shutdown = (signal) => {
  console.log(`\n[Server] ${signal} received. Closing server...`);

  if (server) {
    server.close(() => {
      console.log('[Server] HTTP server closed.');
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
};

process.once('SIGTERM', () => shutdown('SIGTERM'));
process.once('SIGINT', () => shutdown('SIGINT'));

startServer();
