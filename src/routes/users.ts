import express from 'express';
import { userService } from '../services/UserService';
import { validateRequest, userValidation } from '../utils/validation';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth';
import { ApiResponse } from '../types';

const router = express.Router();

// Get all users
router.get('/', async (req, res, next) => {
  try {
    const users = userService.getAllUsers();
    res.json({
      success: true,
      data: users,
    } as ApiResponse);
  } catch (error) {
    next(error);
  }
});

// Get user by ID
router.get('/:id', async (req, res, next) => {
  try {
    const user = userService.getUserById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
      } as ApiResponse);
    }
    
    res.json({
      success: true,
      data: user,
    } as ApiResponse);
  } catch (error) {
    next(error);
  }
});

// Create user
router.post('/', async (req, res, next) => {
  try {
    const userData = validateRequest(userValidation.create, req.body);
    const user = await userService.createUser(userData);
    
    res.status(201).json({
      success: true,
      data: user,
      message: 'User created successfully',
    } as ApiResponse);
  } catch (error) {
    next(error);
  }
});

// Update user
router.put('/:id', requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const updates = validateRequest(userValidation.update, req.body);
    const user = await userService.updateUser(req.params.id, updates);
    
    res.json({
      success: true,
      data: user,
      message: 'User updated successfully',
    } as ApiResponse);
  } catch (error) {
    next(error);
  }
});

// Delete user
router.delete('/:id', requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    await userService.deleteUser(req.params.id);
    
    res.json({
      success: true,
      message: 'User deleted successfully',
    } as ApiResponse);
  } catch (error) {
    next(error);
  }
});

// Search users by name
router.get('/search/:name', async (req, res, next) => {
  try {
    const users = userService.searchUsersByName(req.params.name);
    
    res.json({
      success: true,
      data: users,
    } as ApiResponse);
  } catch (error) {
    next(error);
  }
});

export default router;