import { Router } from 'express';
import {
  getEmailStatus,
  sendEmail,
  sendBulk,
  testEmail
} from '../controllers/emailController.js';

const router = Router();

router.get('/status', getEmailStatus);
router.post('/send', sendEmail);
router.post('/send-bulk', sendBulk);
router.post('/test', testEmail);

export default router;
