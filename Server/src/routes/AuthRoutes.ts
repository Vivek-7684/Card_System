import { Router } from 'express';
import  validate  from '../middlewares/validation.middleware';
import { requireAuth } from '../middlewares/auth.middleware';
import { loginSchema, registerSchema } from '../validation/authSchema';
import { login, register, me, logout } from '../../src/controllers/AuthController';

const router = Router();

router.post('/login', validate(loginSchema), login);
router.post('/register', validate(registerSchema), register);
router.get('/me', requireAuth, me);
router.post('/logout', logout);

export default router;