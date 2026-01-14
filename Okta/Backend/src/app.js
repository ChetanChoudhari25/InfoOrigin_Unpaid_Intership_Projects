// src/app.js
require('dotenv').config(); // load .env ASAP


const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const logger = require('./utils/logger');
const itemRoutes = require('./routes/items');
// const authenticate = require('./middleware/authenticate');

const app = express();

// ---- Logging (no secrets) ----
morgan.token('safe-auth', (req) => {
  const h = req.headers.authorization;
  if (!h) return '-';
  // redact token/basic creds
  const type = h.split(' ')[0];
  return `${type} ***redacted***`;
});
app.use(
  morgan(':remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] - ":user-agent" auth=:safe-auth', {
    stream: { write: (msg) => logger.http(msg.trim()) },
  })
);

// ---- Common middleware ----
app.use(cors());
app.use(express.json());

// ---- Health (no auth) ----
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'items-api' });
});

// ---- Protected CRUD ----
app.use('/items', itemRoutes);

// ---- 404 ----
app.use((req, res) => res.status(404).json({ message: 'Not found' }));

// ---- Error handler ----
app.use((err, _req, res, _next) => {
  logger.error(err.stack || err.message || err);
  res.status(500).json({ message: 'Internal Server Error' });
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});
