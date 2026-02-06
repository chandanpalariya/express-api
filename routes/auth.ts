import { Router } from 'express';
import { signup, login } from '../services/authService';
import { signupSchema, loginSchema } from '../validators/authValidators';
import { validate } from '../middleware/validation';

const router = Router();

router.post('/signup', validate(signupSchema), async (req, res) => {
  try {
    const user = await signup(req.body.email, req.body.password, req.body.role);
    res.status(201).json(user);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'An error occurred';
    res.status(400).json({ error: message });
  }
});

router.post('/login', validate(loginSchema), async (req, res) => {
  try {
    const result = await login(req.body.email, req.body.password);
    res.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'An error occurred';
    res.status(400).json({ error: message });
  }
});

export default router;
