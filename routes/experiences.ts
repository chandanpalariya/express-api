import { Router } from 'express';
import { AuthRequest, requireAuth, requireRole } from '../middleware/auth';
import { createExperience, updateStatus, getExperienceById, listExperiences } from '../services/experienceService';
import { createExperienceSchema, listExperiencesSchema } from '../validators/experienceValidators';
import { validate } from '../middleware/validation';

const router = Router();

router.get('/', validate(listExperiencesSchema), async (req, res) => {
  try {
    const experiences = await listExperiences(req.query);
    res.json({ experiences });
  } catch {
    res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Failed to list experiences', details: [] } });
  }
});

router.post('/', requireAuth, requireRole('host', 'admin'), validate(createExperienceSchema), async (req: AuthRequest, res) => {
  try {
    const experience = await createExperience(req.body, req.user!.id);
    res.status(201).json({ experience });
  } catch {
    res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Failed to create experience', details: [] } });
  }
});

router.patch('/:id/publish', requireAuth, async (req: AuthRequest, res) => {
  try {
    const experience = await getExperienceById(Number(req.params.id));
    if (!experience) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Experience not found', details: [] } });
    if (req.user!.role !== 'admin' && experience.created_by !== req.user!.id) {
      return res.status(403).json({ error: { code: 'FORBIDDEN', message: 'Only owner or admin can publish', details: [] } });
    }
    await updateStatus(experience.id, 'published');
    res.json({ message: 'Published' });
  } catch {
    res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Failed to publish', details: [] } });
  }
});

router.patch('/:id/block', requireAuth, requireRole('admin'), async (req: AuthRequest, res) => {
  try {
    const experience = await getExperienceById(Number(req.params.id));
    if (!experience) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Experience not found', details: [] } });
    await updateStatus(experience.id, 'cancelled');
    res.json({ message: 'Blocked' });
  } catch {
    res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Failed to block', details: [] } });
  }
});

export default router;