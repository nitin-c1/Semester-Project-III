import { Router } from 'express';
import { generateOffer } from '../controllers/aiController.js';
import { validateOfferPayload } from '../middleware/validateRequest.js';

const router = Router();

router.post('/generate-offer', validateOfferPayload, generateOffer);

export default router;
