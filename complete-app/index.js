import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// --- Middleware Imports ---
import { requestId, globalLogger, corsConfig } from './middleware/utils.js';

// --- Route Imports ---
import authRoutes from './routes/auth.js';
import commentRoutes from './routes/comments.js';
import postRoutes from './routes/posts.js';
import userRoutes from './routes/users.js';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// --- Settings & Locals ---
app.set('env', process.env.NODE_ENV || 'development');
app.locals.siteName = 'Express App';

// --- Global Middleware ---
app.use(express.json());
app.use(requestId);
app.use(globalLogger);
app.use(corsConfig);
app.use('/public', express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
  res.locals.requestReceivedAt = new Date().toISOString();
  next();
});

// --- Route Mounting ---
app.use('/auth', authRoutes);
app.use('/comments', commentRoutes);
app.use('/posts', postRoutes);
app.use('/users', userRoutes);

if (app.get('env') === 'development') {
  app.get('/debug', (req, res) =>
    res.json({ locals: app.locals, env: app.get('env') })
  );
}

// --- 404 Handler ---
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// --- Global Error Handler ---
app.use((err, req, res, next) => {
  console.error(`[FATAL-ERROR]: ${err.stack}`);
  const isDev = app.get('env') === 'development';
  res.status(err.status || 500).json({
    message: err.message,
    stack: isDev ? err.stack : null,
  });
});

// --- Server Initialization ---
const PORT = 3000;
const server = app.listen(PORT, () => {
  console.log(
    `${app.locals.siteName} running on port ${PORT} [${app.get('env')}]`
  );
});

// --- Graceful Shutdown ---
process.on('SIGINT', () => {
  server.close(() => {
    console.log('Server shut down cleanly');
    process.exit(0);
  });

  setTimeout(() => {
    console.error('Forced shut down initiated');
    process.exit(1);
  }, 10000);
});
