import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import app from '../server';

describe('API Integration Tests', () => {
  let server: any;

  beforeAll(() => {
    server = app.listen(0); // Use random port for testing
  });

  afterAll(() => {
    server.close();
  });

  describe('Health Check', () => {
    it('should return health status', async () => {
      const response = await request(app).get('/');
      
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain('running');
    });
  });

  describe('User Management', () => {
    it('should create a new user', async () => {
      const userData = {
        email: 'api-test@example.com',
        name: 'API Test User',
        password: 'testpassword123',
      };

      const response = await request(app)
        .post('/api/users')
        .send(userData);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.email).toBe(userData.email);
    });

    it('should get all users', async () => {
      const response = await request(app).get('/api/users');
      
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });
  });

  describe('Authentication', () => {
    it('should login with valid credentials', async () => {
      // First create a user
      const userData = {
        email: 'login-test@example.com',
        name: 'Login Test',
        password: 'testpassword123',
      };

      await request(app)
        .post('/api/users')
        .send(userData);

      // Then try to login
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: userData.email,
          password: userData.password,
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.token).toBeDefined();
    });
  });

  describe('URL Shortener', () => {
    it('should shorten a valid URL', async () => {
      const response = await request(app)
        .post('/api/urls/shorten')
        .send({ url: 'https://example.com/test' });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.shortCode).toHaveLength(6);
    });

    it('should redirect short code to original URL', async () => {
      // First shorten a URL
      const shortenResponse = await request(app)
        .post('/api/urls/shorten')
        .send({ url: 'https://example.com/test' });

      const shortCode = shortenResponse.body.data.shortCode;

      // Then test redirect
      const redirectResponse = await request(app)
        .get(`/${shortCode}`)
        .redirects(0); // Don't follow redirects

      expect(redirectResponse.status).toBe(302);
      expect(redirectResponse.headers.location).toBe('https://example.com/test');
    });

    it('should return stats for short code', async () => {
      // First shorten a URL
      const shortenResponse = await request(app)
        .post('/api/urls/shorten')
        .send({ url: 'https://example.com/stats-test' });

      const shortCode = shortenResponse.body.data.shortCode;

      // Get stats
      const statsResponse = await request(app)
        .get(`/api/urls/stats/${shortCode}`);

      expect(statsResponse.status).toBe(200);
      expect(statsResponse.body.success).toBe(true);
      expect(statsResponse.body.data.originalUrl).toBe('https://example.com/stats-test');
      expect(statsResponse.body.data.clicks).toBe(0);
    });
  });
});