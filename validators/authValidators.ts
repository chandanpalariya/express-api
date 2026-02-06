import { z } from 'zod';

export const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['admin', 'host', 'user']),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});