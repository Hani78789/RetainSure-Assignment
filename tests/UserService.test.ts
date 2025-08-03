import { describe, it, expect, beforeEach } from 'vitest';
import { userService } from '../src/services/UserService';

describe('UserService', () => {
  beforeEach(() => {
    // Reset the service for each test
    (userService as any).users.clear();
    (userService as any).emailIndex.clear();
  });

  describe('createUser', () => {
    it('should create a new user successfully', async () => {
      const userData = {
        email: 'test@example.com',
        name: 'Test User',
        password: 'password123',
      };

      const user = await userService.createUser(userData);

      expect(user.email).toBe(userData.email);
      expect(user.name).toBe(userData.name);
      expect(user.id).toBeDefined();
      expect(user.createdAt).toBeInstanceOf(Date);
      expect((user as any).passwordHash).toBeUndefined();
    });

    it('should throw error for duplicate email', async () => {
      const userData = {
        email: 'test@example.com',
        name: 'Test User',
        password: 'password123',
      };

      await userService.createUser(userData);
      
      await expect(userService.createUser(userData)).rejects.toThrow('Email already exists');
    });
  });

  describe('getUserById', () => {
    it('should return user when found', async () => {
      const userData = {
        email: 'test@example.com',
        name: 'Test User',
        password: 'password123',
      };

      const createdUser = await userService.createUser(userData);
      const foundUser = userService.getUserById(createdUser.id);

      expect(foundUser).toEqual(createdUser);
    });

    it('should return null when user not found', () => {
      const user = userService.getUserById('nonexistent');
      expect(user).toBeNull();
    });
  });

  describe('authenticateUser', () => {
    it('should authenticate user with correct credentials', async () => {
      const userData = {
        email: 'test@example.com',
        name: 'Test User',
        password: 'password123',
      };

      await userService.createUser(userData);
      
      const authResponse = await userService.authenticateUser({
        email: userData.email,
        password: userData.password,
      });

      expect(authResponse.user.email).toBe(userData.email);
      expect(authResponse.token).toBeDefined();
    });

    it('should throw error for invalid credentials', async () => {
      await expect(userService.authenticateUser({
        email: 'nonexistent@example.com',
        password: 'wrongpassword',
      })).rejects.toThrow('Invalid credentials');
    });
  });

  describe('searchUsersByName', () => {
    it('should find users by partial name match', async () => {
      await userService.createUser({
        email: 'john@example.com',
        name: 'John Doe',
        password: 'password123',
      });

      await userService.createUser({
        email: 'jane@example.com',
        name: 'Jane Smith',
        password: 'password123',
      });

      const results = userService.searchUsersByName('john');
      expect(results).toHaveLength(1);
      expect(results[0].name).toBe('John Doe');
    });
  });
});