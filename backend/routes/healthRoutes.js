import { Router } from 'express';
import { openRouterConfig } from '../config/openrouter.js';

const router = Router();

router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    hasApiKey: openRouterConfig.hasApiKey,
    model: openRouterConfig.defaultModel
  });
});

export default router;
