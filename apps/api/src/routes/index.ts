import { Router } from 'express';
import { validateBody } from '@/middlewares/validateBody';
import { userSchema } from '@/validators/userSchema';
import { createUserController } from '@/controllers/userController';

const publicRouter = Router();
const privateRouter = Router();

const userController = createUserController();

// Public User Routes
publicRouter.post(
  '/users',
  validateBody(userSchema),
  userController.create
);

publicRouter.get(
  '/users/:id',
  userController.read
);

export { publicRouter, privateRouter };
