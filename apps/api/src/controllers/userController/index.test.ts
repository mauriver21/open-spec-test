import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import express from 'express';
import { createUserController } from './index';

vi.mock('@/repositories/userRepository', () => {
  return {
    createUserRepository: vi.fn().mockReturnValue({
      create: vi.fn().mockResolvedValue({ id: 1, name: 'John Doe', createdAt: 'now', updatedAt: 'now' }),
      read: vi.fn().mockImplementation((id: number) => {
        if (id === 1) {
          return Promise.resolve({ id: 1, name: 'John Doe', createdAt: 'now', updatedAt: 'now' });
        }
        return Promise.resolve(undefined);
      }),
    }),
  };
});

const app = express();
app.use(express.json());

const userController = createUserController();
app.post('/users', userController.create);
app.get('/users/:id', userController.read);

describe('User Controller Integration Tests', () => {
  it('POST /users should create user', async () => {
    const res = await request(app).post('/users').send({ name: 'John Doe' });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id', 1);
    expect(res.body).toHaveProperty('name', 'John Doe');
  });

  it('GET /users/:id should return user details', async () => {
    const res = await request(app).get('/users/1');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('id', 1);
    expect(res.body).toHaveProperty('name', 'John Doe');
  });
});
