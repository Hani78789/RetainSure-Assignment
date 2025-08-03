import { User, CreateUserRequest, UpdateUserRequest, LoginRequest, AuthResponse } from '../types';
import { hashPassword, comparePassword, generateToken } from '../utils/crypto';
import { generateId } from '../utils/generators';

class UserService {
  private users: Map<string, User> = new Map();
  private emailIndex: Map<string, string> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Add some initial test data
    const testUsers = [
      { email: 'john@example.com', name: 'John Doe', password: 'password123' },
      { email: 'jane@example.com', name: 'Jane Smith', password: 'password123' },
    ];

    testUsers.forEach(async (userData) => {
      await this.createUser(userData);
    });
  }

  async createUser(userData: CreateUserRequest): Promise<Omit<User, 'passwordHash'>> {
    if (this.emailIndex.has(userData.email)) {
      throw new Error('Email already exists');
    }

    const id = generateId();
    const passwordHash = await hashPassword(userData.password);
    const now = new Date();

    const user: User = {
      id,
      email: userData.email,
      name: userData.name,
      passwordHash,
      createdAt: now,
      updatedAt: now,
    };

    this.users.set(id, user);
    this.emailIndex.set(userData.email, id);

    const { passwordHash: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async updateUser(id: string, updates: UpdateUserRequest): Promise<Omit<User, 'passwordHash'>> {
    const user = this.users.get(id);
    if (!user) {
      throw new Error('User not found');
    }

    // Check if email is being updated and if it conflicts
    if (updates.email && updates.email !== user.email) {
      if (this.emailIndex.has(updates.email)) {
        throw new Error('Email already exists');
      }
      this.emailIndex.delete(user.email);
      this.emailIndex.set(updates.email, id);
    }

    const updatedUser: User = {
      ...user,
      ...(updates.email && { email: updates.email }),
      ...(updates.name && { name: updates.name }),
      ...(updates.password && { passwordHash: await hashPassword(updates.password) }),
      updatedAt: new Date(),
    };

    this.users.set(id, updatedUser);

    const { passwordHash: _, ...userWithoutPassword } = updatedUser;
    return userWithoutPassword;
  }

  async deleteUser(id: string): Promise<void> {
    const user = this.users.get(id);
    if (!user) {
      throw new Error('User not found');
    }

    this.users.delete(id);
    this.emailIndex.delete(user.email);
  }

  getUserById(id: string): Omit<User, 'passwordHash'> | null {
    const user = this.users.get(id);
    if (!user) return null;

    const { passwordHash: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  getAllUsers(): Omit<User, 'passwordHash'>[] {
    return Array.from(this.users.values()).map(user => {
      const { passwordHash: _, ...userWithoutPassword } = user;
      return userWithoutPassword;
    });
  }

  searchUsersByName(name: string): Omit<User, 'passwordHash'>[] {
    const searchTerm = name.toLowerCase();
    return Array.from(this.users.values())
      .filter(user => user.name.toLowerCase().includes(searchTerm))
      .map(user => {
        const { passwordHash: _, ...userWithoutPassword } = user;
        return userWithoutPassword;
      });
  }

  async authenticateUser(credentials: LoginRequest): Promise<AuthResponse> {
    const userId = this.emailIndex.get(credentials.email);
    if (!userId) {
      throw new Error('Invalid credentials');
    }

    const user = this.users.get(userId);
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isValidPassword = await comparePassword(credentials.password, user.passwordHash);
    if (!isValidPassword) {
      throw new Error('Invalid credentials');
    }

    const token = generateToken(user.id);
    const { passwordHash: _, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword,
      token,
    };
  }
}

export const userService = new UserService();