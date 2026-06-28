import { describe, it, expect, vi } from 'vitest';
import { createUserRepository } from './index';
import { createUserModel } from '@/models/userModel';

vi.mock('@/models/userModel', () => {
  return {
    createUserModel: vi.fn().mockReturnValue({
      create: vi.fn().mockResolvedValue({ id: 1, name: 'Alice', createdAt: 'now', updatedAt: 'now' }),
      read: vi.fn().mockImplementation((id: number) => {
        if (id === 1) {
          return Promise.resolve({ id: 1, name: 'Alice', createdAt: 'now', updatedAt: 'now' });
        }
        return Promise.resolve(undefined);
      }),
    }),
  };
});

describe('User Repository Unit Tests', () => {
  it('should create a user successfully', async () => {
    const repo = createUserRepository();
    const user = await repo.create({ name: 'Alice' });
    expect(user).toHaveProperty('id', 1);
    expect(user).toHaveProperty('name', 'Alice');
  });

  it('should read a user successfully', async () => {
    const repo = createUserRepository();
    const user = await repo.read(1);
    expect(user).toHaveProperty('id', 1);
    expect(user).toHaveProperty('name', 'Alice');
  });

  it('should throw an error if user is not found', async () => {
    const repo = createUserRepository();
    await expect(repo.read(999)).rejects.toThrow('User with ID 999 not found');
  });
});
