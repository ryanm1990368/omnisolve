import { Router } from 'express';
import { authenticate } from '@middleware/authenticate';

const router = Router();

// All gamification routes require authentication
router.use(authenticate);

router.get('/achievements', (req, res) => {
  res.json({ success: true, data: { message: 'Get achievements endpoint' } });
});

router.get('/streaks', (req, res) => {
  res.json({ success: true, data: { message: 'Get streaks endpoint' } });
});

router.get('/goals', (req, res) => {
  res.json({ success: true, data: { message: 'Get goals endpoint' } });
});

router.post('/goals', (req, res) => {
  res.json({ success: true, data: { message: 'Create goal endpoint' } });
});

export default router;
