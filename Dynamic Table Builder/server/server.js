import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { pool, query } from './db.js';
import { api } from './api.js';
import { createTable, getRegistry } from './meta.js';
import { validateSchema } from './validator.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// health
app.get('/health', async (_req, res) => {
  const [conn] = await pool.query('SELECT 1 AS ok');
  res.json({ ok: true, db: conn[0].ok === 1 });
});

// registry
app.get('/builder/tables', async (_req, res, next) => {
  try { res.json(await getRegistry()); } catch (e) { next(e); }
});

// create new table
app.post('/builder/tables', async (req, res, next) => {
  try {
    const { tableName, columns } = req.body || {};
    const normalized = validateSchema({ tableName, columns });
    const exist = await query('SELECT 1 FROM system_tables WHERE table_name = :t LIMIT 1', { t: tableName });
    if (exist.length) return res.status(400).json({ error: 'validation_error', fields: { tableName: 'already_exists' } });

    const created = await createTable({ tableName, columns: normalized });
    res.status(201).json(created);
  } catch (e) { next(e); }
});

// generated CRUD
app.use('/api', api);

// error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(400).json({ error: err.message || 'bad_request' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
