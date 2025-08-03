import express from 'express';
import { userService } from '../services/UserService';
import { validateRequest, userValidation } from '../utils/validation';
import { ApiResponse } from '../types';

const router = express.Router();

// Login
router.post('/login', async (req, res, next) => {
  try {
    const credentials = validateRequest(userValidation.login, req.body);
    const authResponse = await userService.authenticateUser(credentials);
    
    res.json({
      success: true,
      data: authResponse,
      message: 'Login successful',
    } as ApiResponse);
  } catch (error) {
    next(error);
  }
});

// Register (alternative endpoint for user creation)
router.post('/register', async (req, res, next) => {
  try {
    const userData = validateRequest(userValidation.create, req.body);
    const user = await userService.createUser(userData);
    
    res.status(201).json({
      success: true,
      data: user,
      message: 'User registered successfully',
    } as ApiResponse);
  } catch (error) {
    next(error);
  }
});

export default router;