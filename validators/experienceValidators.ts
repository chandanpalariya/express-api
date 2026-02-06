import { z } from 'zod';

export const createExperienceSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  location: z.string().min(1),
  price: z.number().int().positive(),
  start_time: z.string().datetime(),
});

export const listExperiencesSchema = z.object({
  location: z.string().optional(),
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
  page: z.string().transform(Number).optional(),
  limit: z.string().transform(Number).optional(),
  sort: z.enum(['asc', 'desc']).optional(),
});