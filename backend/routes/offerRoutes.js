import { Router } from 'express';
import {
  getOffers,
  getOfferById,
  createOffer,
  updateOffer,
  updateStatus,
  deleteOffer
} from '../controllers/offerController.js';

const router = Router();

router.get('/', getOffers);
router.get('/:id', getOfferById);
router.post('/', createOffer);
router.put('/:id', updateOffer);
router.patch('/:id/status', updateStatus);
router.delete('/:id', deleteOffer);

export default router;
