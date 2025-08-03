# Retain Coding Challenge Solution

A modern, secure implementation of both the User Management refactoring challenge and URL Shortener service, built with TypeScript, Express, and React.

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Backend Server**
   ```bash
   npm run dev:server
   ```
   Server will run on http://localhost:5000

3. **Start the Frontend (New Terminal)**
   ```bash
   npm run dev
   ```
   Frontend will run on http://localhost:5173

4. **Run Tests**
   ```bash
   npm test
   ```

## Features

### Task 1: User Management (Refactored)
- ✅ Clean, modular architecture with proper separation of concerns
- ✅ Secure password hashing with bcrypt
- ✅ JWT-based authentication
- ✅ Comprehensive input validation
- ✅ RESTful API design
- ✅ Error handling and proper HTTP status codes
- ✅ Search functionality
- ✅ CRUD operations with proper authorization

### Task 2: URL Shortener (Built from Scratch)
- ✅ URL shortening with 6-character codes
- ✅ URL redirection with click tracking
- ✅ Analytics and statistics
- ✅ Concurrent request handling
- ✅ URL validation and error handling
- ✅ Optional user association

### Additional Features
- ✅ Modern React frontend with responsive design
- ✅ Comprehensive test suite
- ✅ Security middleware (helmet, CORS, rate limiting)
- ✅ TypeScript throughout for type safety
- ✅ Clean API documentation

## API Endpoints

### User Management
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get specific user
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user (requires auth)
- `DELETE /api/users/:id` - Delete user (requires auth)
- `GET /api/users/search/:name` - Search users by name

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### URL Shortener
- `POST /api/urls/shorten` - Shorten URL
- `GET /:shortCode` - Redirect to original URL
- `GET /api/urls/stats/:shortCode` - Get URL statistics
- `GET /api/urls` - Get all URLs (optionally filtered by user)

## Test Credentials

For testing the application, use these credentials:
- **Email**: john@example.com
- **Password**: password123

## Architecture Highlights

### Security
- Password hashing with bcrypt (12 salt rounds)
- JWT authentication with 24-hour expiration
- Input validation using Joi schemas
- Rate limiting (100 requests per 15 minutes)
- Security headers with Helmet.js

### Code Organization
- Service layer for business logic
- Route handlers for HTTP concerns
- Middleware for cross-cutting concerns
- Utility functions for reusable logic
- TypeScript interfaces for type safety

### Data Management
- Optimized in-memory storage with Map structures
- Proper indexing for fast lookups
- Data consistency validation
- Click tracking for analytics

## Production Considerations

For production deployment, consider:
- Database integration (PostgreSQL recommended)
- Redis for caching frequently accessed URLs
- Environment-based configuration
- Structured logging and monitoring
- Load balancing for multiple instances
- CDN for global URL redirection

See `CHANGES.md` for detailed implementation notes and architectural decisions.