import { Router } from 'express';
import { createShortUrl, redirectShortUrl, getStats } from '../controllers/shorturlsController.js';

const router = Router();

router.post('/shorturls', createShortUrl);
router.get('/shorturls/:shortcode', getStats);
router.get('/:shortcode', redirectShortUrl);

export default router;