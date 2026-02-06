import { Router } from 'express';
import { AuthRequest, requireAuth, requireRole } from '../middlewares/auth';
import { createBooking } from '../services/bookingService';
import { getExperienceById } from '../services/experienceService';
import { bookSchema } from '../validators/bookingValidators';
import { validate } from '../middlewares/validation';

const router = Router();

router.post('/:id/book', requireAuth, requireRole('user', 'admin'), validate(bookSchema), async (req: AuthRequest, res) => {
  try {
    const experience = await getExperienceById(Number(req.params.id));
    if (!experience) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Experience not found', details: [] } });
    if (experience.status !== 'published') return res.status(400).json({ error: { code: 'NOT_PUBLISHED', message: 'Experience not published', details: [] } });
    if (experience.created_by === req.user!.id) return res.status(403).json({ error: { code: 'FORBIDDEN', message: 'Hosts cannot book their own experiences', details: [] } });
    const booking = await createBooking(experience.id, req.user!.id, req.body.seats);
    res.status(201).json({ booking });
  } catch (err: any) {
    if (err.message === 'Duplicate booking') {
      res.status(409).json({ error: { code: 'DUPLICATE_BOOKING', message: 'Already booked', details: [] } });
    } else {
      res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Failed to book', details: [] } });
    }
  }
});

export default router;