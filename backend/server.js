import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import { connectDB } from './config/db.js';
import { seedAdminAccount } from './config/seedAdmin.js';

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  await seedAdminAccount();

  const server = app.listen(PORT, () => {
    console.log('====================================================');
    console.log(' Student Counselling Portal Auth API');
    console.log(` Mode:   ${process.env.NODE_ENV || 'development'}`);
    console.log(` Port:   ${PORT}`);
    console.log(` Health: http://127.0.0.1:${PORT}/api/v1/health`);
    console.log('====================================================');
  });

  process.on('SIGTERM', () => {
    server.close(() => {
      console.info('[Server] Process terminated.');
    });
  });
};

startServer();
