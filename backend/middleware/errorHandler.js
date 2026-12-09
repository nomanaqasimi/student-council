export const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: 'An account with this email already exists.',
      timestamp: new Date().toISOString(),
    });
  }

  if (err.message && err.message.startsWith('CORS policy blocked origin')) {
    return res.status(403).json({
      success: false,
      message: err.message,
      timestamp: new Date().toISOString(),
    });
  }

  console.error(`[Error] ${req.method} ${req.originalUrl}:`, err.message);

  return res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    timestamp: new Date().toISOString(),
  });
};
