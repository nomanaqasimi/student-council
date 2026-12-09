import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import routes from './routes/index.js';
import { apiLimiter } from './middleware/rateLimiter.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

// Trust first reverse-proxy hop (Render, Railway, Vercel, Nginx) for accurate IP rate limiting
app.set('trust proxy', 1);

// Secure HTTP response headers
app.use(helmet());

// Parse comma-separated CLIENT_URL values; include Vite localhost origins in non-production
const envOrigins = (process.env.CLIENT_URL || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const devOrigins =
  process.env.NODE_ENV !== 'production'
    ? ['http://localhost:5173', 'http://127.0.0.1:5173']
    : [];

const allowedOrigins = Array.from(new Set([...envOrigins, ...devOrigins]));

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow non-browser requests (health probes, curl, server-to-server) with no Origin header
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS policy blocked origin: ${origin}`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Explicit body payload size limits
app.use(express.json({ limit: '50kb' }));
app.use(express.urlencoded({ extended: true, limit: '50kb' }));

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Student Counselling & Guidance Portal — Authentication API',
    health: '/api/v1/health',
  });
});

// Apply general rate limiter to all API routes
app.use('/api/v1', apiLimiter, routes);
app.use('/api', apiLimiter, routes);

app.use(notFound);
app.use(errorHandler);

export default app;
