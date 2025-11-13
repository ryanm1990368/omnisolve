import { Router } from 'express';
import { authenticate } from '@middleware/authenticate';

const router = Router();

// All lifestyle routes require authentication
router.use(authenticate);

router.post('/sleep', (req, res) => {
  res.json({ success: true, data: { message: 'Log sleep endpoint' } });
});

router.post('/nutrition', (req, res) => {
  res.json({ success: true, data: { message: 'Log nutrition endpoint' } });
});

router.post('/activity', (req, res) => {
  res.json({ success: true, data: { message: 'Log activity endpoint' } });
});

router.post('/stress', (req, res) => {
  res.json({ success: true, data: { message: 'Log stress endpoint' } });
});

export default router;
