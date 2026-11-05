import { Router } from 'express';
import {
  getCampaigns,
  createCampaign,
  deleteCampaign,
  clearAll
} from '../controllers/campaignController.js';

const router = Router();

router.get('/', getCampaigns);
router.post('/', createCampaign);
router.delete('/:id', deleteCampaign);
router.delete('/', clearAll);

export default router;
