const router = require('express').Router();
const NodeCache = require('node-cache');
const { Hub } = require('../models');
const authGuard = require('../middleware/authGuard'), authorize = require('../middleware/authorize');
const cache = new NodeCache({ stdTTL: 60 });

router.get('/', async (req, res) => {
  let hubs = cache.get('hubs:all');
  res.set('X-Cache', hubs ? 'HIT' : 'MISS');
  if (!hubs) { hubs = await Hub.find().lean(); cache.set('hubs:all', hubs); }
  res.json(hubs);
});

router.patch('/:id', authGuard, authorize('agent'), async (req, res) => {
  const hub = await Hub.findById(req.params.id);
  if (!hub) return res.status(404).json({ success: false, message: 'Hub not found' });
  hub.isOperational = !hub.isOperational;
  await hub.save();
  cache.del('hubs:all');
  res.json(hub);
});
module.exports = router;
