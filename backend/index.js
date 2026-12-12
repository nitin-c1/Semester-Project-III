import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import cors from 'cors';
import { config } from './config/env.js';
import { openRouterConfig } from './config/openrouter.js';
import { errorHandler } from './middleware/errorHandler.js';

// Modular routes
import aiRoutes from './routes/aiRoutes.js';
import campaignRoutes from './routes/campaignRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import emailRoutes from './routes/emailRoutes.js';
import healthRoutes from './routes/healthRoutes.js';
import offerRoutes from './routes/offerRoutes.js';
import redemptionRoutes from './routes/redemptionRoutes.js';
import { isEmailConfigured } from './config/email.js';
import { connectDB } from './config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = config.port;

// Warm up MongoDB in persistent environments; serverless handlers also await connectDB() per request
if (!process.env.VERCEL) {
  connectDB();
}

// Allow configured origins in split deployments; allow all if CORS_ORIGIN is not explicitly restricted
const allowedOrigins = config.corsOrigin
  .split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);

app.use(
  cors(
    allowedOrigins.length > 0
      ? {
          origin(origin, callback) {
            if (!origin) return callback(null, true);
            const normalized = origin.replace(/\/+$/, '');
            if (allowedOrigins.includes(normalized) || (!config.isProduction && normalized.startsWith('http://localhost:'))) {
              return callback(null, true);
            }
            return callback(new Error(`CORS blocked for origin: ${origin}`));
          },
          credentials: true
        }
      : undefined
  )
);
app.use(express.json());

// Ensure MongoDB connection is ready (essential for serverless cold starts)
app.use('/api', async (req, res, next) => {
  await connectDB();
  next();
});

// Mount modular routes
app.use('/api', healthRoutes);
app.use('/api', aiRoutes);
app.use('/api/campaigns', campaignRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/email', emailRoutes);
app.use('/api/offers', offerRoutes);
app.use('/api/redemptions', redemptionRoutes);

// Return JSON 404 for unknown API endpoints instead of falling through to SPA HTML
app.use('/api', (req, res) => {
  res.status(404).json({ success: false, error: `API route not found: ${req.originalUrl}` });
});

// Serve built frontend in single-server deployments when frontend/dist exists
const frontendDistPath = path.resolve(__dirname, '../frontend/dist');
const frontendIndexPath = path.join(frontendDistPath, 'index.html');
if (fs.existsSync(frontendIndexPath)) {
  app.use(express.static(frontendDistPath));
  app.get(/^(?!\/api(?:\/|$)).*/, (req, res) => {
    res.sendFile(frontendIndexPath);
  });
} else {
  app.get('/', (req, res) => {
    res.json({
      success: true,
      service: 'MarketMate AI Backend API',
      health: '/api/health'
    });
  });
}

// Global Error Handler
app.use(errorHandler);

// Start standalone HTTP server only outside Vercel serverless runtime
if (!process.env.VERCEL) {
  const server = app.listen(PORT, () => {
    console.log(`\n🚀 Backend server running on http://localhost:${PORT}`);
    console.log(`🤖 Active Model: ${openRouterConfig.defaultModel}`);
    console.log(`🔑 OpenRouter Key: ${openRouterConfig.hasApiKey ? 'Configured ✅' : 'Missing ❌'}`);
    console.log(`📧 Email Service: ${isEmailConfigured() ? `Configured ✅ (${config.email.user || config.email.from || 'API'})` : 'Pending Credentials ⚠️ (Add EMAIL_USER/EMAIL_PASS or BREVO_API_KEY)'}`);
    console.log(`Ready to handle requests. Press Ctrl+C to stop.\n`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`\n❌ [PORT CONFLICT] Port ${PORT} is already in use by another process.`);
      console.error(`👉 Solution: Stop the existing process running on port ${PORT} or change PORT in .env\n`);
    } else {
      console.error(`\n❌ Server failed to start:`, err.message || err);
    }
    process.exit(1);
  });
}

export default app;
