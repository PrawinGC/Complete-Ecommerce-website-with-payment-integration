const request = require('supertest');
const app = require('../server'); // Ensure path is correct

describe('Auth API Tests', () => {
  // Signup Test
  it('POST /api/auth/register - should create a new user', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Test User',
      email: 'testuser@example.com',
      password: '123456'
    });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('token');
  });

  // Login Test
  it('POST /api/auth/login - should login an existing user', async () => {
    // First register the user
    await request(app).post('/api/auth/register').send({
      name: 'Test User',
      email: 'testuser@example.com',
      password: '123456'
    });

    // Then attempt login
    const res = await request(app).post('/api/auth/login').send({
      email: 'testuser@example.com',
      password: '123456'
    });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
  });

  // Invalid Login Test
  it('POST /api/auth/login - should return 401 for invalid credentials', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'wrong@example.com',
      password: 'wrongpassword'
    });

    expect(res.statusCode).toBe(401);
  });
});
