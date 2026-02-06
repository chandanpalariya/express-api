import { z } from 'zod';

export const bookSchema = z.object({
  seats: z.number().int().min(1),
});