import { Request, Response } from 'express';
import { createUserRepository } from '@/repositories/userRepository';

const userRepository = createUserRepository();

export const createUserController = () => {
  const create = async (req: Request, res: Response) => {
    try {
      const { id: _, ...payload } = req.body;
      const data = await userRepository.create(payload);
      return res.status(201).json(data);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  };

  const read = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const data = await userRepository.read(Number(id));
      return res.status(200).json(data);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  };

  return { create, read };
};
