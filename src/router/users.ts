import { Router } from 'express';

import UserController from '../controller/UserController';
import { LoginDto } from '../dto/login.dto';
import { RegistrationDto } from '../dto/registration.dto';
import { authMiddleware } from '../middleware/auth.middleware';
import { validationMiddleware } from '../middleware/validation.middleware';

const router = Router();

router.post(
  '/registration',
  validationMiddleware(RegistrationDto),
  UserController.registration,
);
router.post('/login', validationMiddleware(LoginDto), UserController.login);
router.post('/logout', UserController.logout);
router.get('/activate/:link', UserController.activateLink);
router.get('/refresh', UserController.refresh);
router.get('/users', authMiddleware, UserController.users);

export default router;
