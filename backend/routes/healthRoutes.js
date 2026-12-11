import { Router } from 'express';
import mongoose from 'mongoose';
import { config } from '../config/env.js';
import { openRouterConfig } from '../config/openrouter.js';

const router = Router();

router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    environment: config.nodeEnv,
    dbConnected: mongoose.connection.readyState === 1,
    hasApiKey: openRouterConfig.hasApiKey,
    model: openRouterConfig.defaultModel
  });
});

export default router;
