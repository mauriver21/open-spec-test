import { users, User } from '@/db/schema/users';
import { eq } from 'drizzle-orm';
import { db } from '@/db';

export const createUserModel = () => {
  const create = async (
    user: Omit<User, 'createdAt' | 'updatedAt' | 'id'>
  ): Promise<User> => {
    const [data] = await db.insert(users).values(user).returning();
    return data;
  };

  const read = async (id: number): Promise<User | undefined> => {
    const [data] = await db.select().from(users).where(eq(users.id, id));
    return data;
  };

  return { create, read };
};
