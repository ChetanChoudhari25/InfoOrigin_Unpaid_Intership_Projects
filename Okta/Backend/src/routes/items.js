// src/routes/items.js
const express = require('express');
const router = express.Router();

const data = require('../data/items');
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');

router.get('/', authenticate, authorize('read'), (req, res) => {
  res.json(data.getAll());
});

router.get('/:id', authenticate, authorize('read'), (req, res) => {
  const item = data.getById(Number(req.params.id));
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
});

router.post('/', authenticate, authorize('write'), (req, res) => {
  const name = (req.body?.name || '').trim();
  if (!name) return res.status(400).json({ message: 'name is required' });

  const created = data.add({ id: Date.now(), name });
  res.status(201).json(created);
});

router.put('/:id', authenticate, authorize('write'), (req, res) => {
  const id = Number(req.params.id);
  const updated = data.update(id, req.body || {});
  if (!updated) return res.status(404).json({ message: 'Not found' });
  res.json(updated);
});

router.delete('/:id', authenticate, authorize('delete'), (req, res) => {
  const id = Number(req.params.id);
  const existed = !!data.getById(id);
  data.remove(id);
  if (!existed) return res.status(404).json({ message: 'Not found' });
  res.status(204).send();
});

module.exports = router;
