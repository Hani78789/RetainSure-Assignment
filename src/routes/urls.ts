import express from 'express';
import { urlService } from '../services/UrlService';
import { validateRequest, urlValidation } from '../utils/validation';
import { optionalAuth, AuthenticatedRequest } from '../middleware/auth';
import { ApiResponse } from '../types';

const router = express.Router();

// Shorten URL
router.post('/shorten', optionalAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const urlData = validateRequest(urlValidation.shorten, req.body);
    const result = urlService.shortenUrl(urlData, req.userId);
    
    res.status(201).json({
      success: true,
      data: result,
      message: 'URL shortened successfully',
    } as ApiResponse);
  } catch (error) {
    next(error);
  }
});

// Get URL stats
router.get('/stats/:shortCode', async (req, res, next) => {
  try {
    const stats = urlService.getStats(req.params.shortCode);
    if (!stats) {
      return res.status(404).json({
        success: false,
        error: 'Short code not found',
      } as ApiResponse);
    }
    
    res.json({
      success: true,
      data: stats,
    } as ApiResponse);
  } catch (error) {
    next(error);
  }
});

// Get all URLs (requires auth)
router.get('/', optionalAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const urls = urlService.getAllUrls(req.userId);
    
    res.json({
      success: true,
      data: urls,
    } as ApiResponse);
  } catch (error) {
    next(error);
  }
});

export default router;