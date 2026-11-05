import path from 'path';
import { fileURLToPath } from 'url';

// Resolve __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

const app = express();
const PORT = config.port;

// Connect to MongoDB Database
connectDB();

app.use(cors());
app.use(express.json());

// Mount modular routes
app.use('/api', healthRoutes);
app.use('/api', aiRoutes);
app.use('/api/campaigns', campaignRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/email', emailRoutes);
app.use('/api/offers', offerRoutes);
app.use('/api/redemptions', redemptionRoutes);

// Global Error Handler
app.use(errorHandler);

// Start Server
const server = app.listen(PORT, () => {
  console.log(`\n🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`🤖 Active Model: ${openRouterConfig.defaultModel}`);
  console.log(`🔑 OpenRouter Key: ${openRouterConfig.hasApiKey ? 'Configured ✅' : 'Missing ❌'}`);
  console.log(`📧 Nodemailer Email: ${isEmailConfigured() ? `Configured ✅ (${config.email.user})` : 'Pending Credentials ⚠️ (Add EMAIL_USER & EMAIL_PASS in .env)'}`);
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
