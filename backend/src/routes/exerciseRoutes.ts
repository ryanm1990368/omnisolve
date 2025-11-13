import { Router } from 'express';
import { authenticate } from '@middleware/authenticate';

const router = Router();

// Public routes
router.get('/', (req, res) => {
  res.json({ success: true, data: { message: 'List exercises endpoint' } });
});

router.get('/:id', (req, res) => {
  res.json({ success: true, data: { message: 'Get exercise detail endpoint' } });
});

// Protected routes
router.use(authenticate);

router.post('/sessions', (req, res) => {
  res.json({ success: true, data: { message: 'Create exercise session endpoint' } });
});

router.get('/sessions/:id', (req, res) => {
  res.json({ success: true, data: { message: 'Get session results endpoint' } });
});

export default router;
