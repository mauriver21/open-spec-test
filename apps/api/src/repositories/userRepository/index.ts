import { User } from '@/db/schema/users';
import { createUserModel } from '@/models/userModel';

const userModel = createUserModel();

export const createUserRepository = () => {
  const create = async (
    userData: Omit<Omit<User, 'createdAt' | 'updatedAt'>, 'id'>
  ) => {
    try {
      const newUser = await userModel.create(userData);
      return newUser;
    } catch (error) {
      throw new Error(`[Repo Error] Failed to create user: ${error}`);
    }
  };

  const read = async (id: number) => {
    try {
      const user = await userModel.read(id);
      if (!user) throw new Error(`User with ID ${id} not found`);
      return user;
    } catch (error) {
      throw new Error(`[Repo Error] Failed to fetch user: ${error}`);
    }
  };

  return { create, read };
};
