import { Router } from 'express';
import {
  getCampaignBySlug,
  claimOffer,
  getRedemptions
} from '../controllers/redemptionController.js';

const router = Router();

router.get('/campaign/:slug', getCampaignBySlug);
router.post('/claim', claimOffer);
router.get('/', getRedemptions);

export default router;
