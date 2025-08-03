import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { urlService } from '../src/services/UrlService';
import { errorHandler } from '../src/middleware/errorHandler';
import userRoutes from '../src/routes/users';
import authRoutes from '../src/routes/auth';
import urlRoutes from '../src/routes/urls';

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet());
app.use(cors());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    success: false,
    error: 'Too many requests, please try again later.',
  },
});
app.use(limiter);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'User Management & URL Shortener API is running',
    timestamp: new Date().toISOString(),
  });
});

// API routes
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/urls', urlRoutes);

// URL redirect handler (must be after API routes)
app.get('/:shortCode', (req, res) => {
  const { shortCode } = req.params;
  
  // Skip if this looks like an API route or static file
  if (shortCode.includes('.') || shortCode.startsWith('api')) {
    return res.status(404).json({
      success: false,
      error: 'Not found',
    });
  }

  const url = urlService.getUrlByShortCode(shortCode);
  if (!url) {
    return res.status(404).json({
      success: false,
      error: 'Short code not found',
    });
  }

  // Increment click count and redirect
  urlService.incrementClicks(shortCode);
  res.redirect(302, url.originalUrl);
});

// Error handling middleware (must be last)
app.use(errorHandler);

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

export default app;