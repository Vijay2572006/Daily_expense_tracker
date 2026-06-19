import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

import authRouter from './auth.js';
import expensesRouter from './expenses.js';
import billingRouter from './billing.js';

// Resolve directory paths since we are using ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const app = express();
const PORT = process.env.PORT || 3000;

// Standard Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Enable CORS for frontend development servers
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));

// API Routes
app.use('/api/auth', authRouter);
app.use('/api/expenses', expensesRouter);
app.use('/api/billing', billingRouter);

// Serve built frontend assets in production mode
const distPath = path.join(ROOT_DIR, 'dist');
if (fs.existsSync(distPath)) {
  console.log(`[Server] Serving production assets from: ${distPath}`);
  app.use(express.static(distPath));
  
  // Return main SPA page for any unmatched request
  app.get('/{*splat}', (req, res, next) => {
    // Skip API routes
    if (req.path.startsWith('/api')) {
      return next();
    }
    res.sendFile(path.join(distPath, 'index.html'));
  });
} else {
  console.log('[Server] Running in Development Mode. Frontend should be served via Vite (port 5173).');
}

// Error handling fallback
app.use((err, req, res, next) => {
  console.error('[Server Error]:', err.stack);
  res.status(500).json({ error: 'Internal server error occurred.' });
});

app.listen(PORT, () => {
  console.log(`========================================`);
  console.log(`  XPENSE SAAS BACKEND READY ON PORT ${PORT} `);
  console.log(`  Endpoint URL: http://localhost:${PORT}/ `);
  console.log(`========================================`);
});
