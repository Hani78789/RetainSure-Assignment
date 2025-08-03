import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../types';

export function errorHandler(
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.error('Error:', error.message);

  // Handle specific error types
  if (error.message.includes('Email already exists')) {
    return res.status(409).json({
      success: false,
      error: error.message,
    } as ApiResponse);
  }

  if (error.message.includes('User not found')) {
    return res.status(404).json({
      success: false,
      error: error.message,
    } as ApiResponse);
  }

  if (error.message.includes('Invalid credentials')) {
    return res.status(401).json({
      success: false,
      error: error.message,
    } as ApiResponse);
  }

  if (error.message.includes('Invalid URL')) {
    return res.status(400).json({
      success: false,
      error: error.message,
    } as ApiResponse);
  }

  // Default error response
  res.status(500).json({
    success: false,
    error: 'Internal server error',
  } as ApiResponse);
}