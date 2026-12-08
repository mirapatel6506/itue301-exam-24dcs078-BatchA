const router = require('express').Router();
const { Parcel, Hub, Customer } = require('../models');
const authGuard = require('../middleware/authGuard'), authorize = require('../middleware/authorize');
const validateParcel = require('../middleware/validateParcel');
const events = require('../events/parcelEvents');
const FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];
const fail = (res, code, message) => res.status(code).json({ success: false, message });

router.post('/', authGuard, authorize('customer'), validateParcel, async (req, res) => {
  const { originHubId, destinationCity, weightKg, serviceType } = req.body;
  const hub = await Hub.findById(originHubId);
  if (!hub || !hub.isOperational) return fail(res, 400, 'Origin hub is missing or not operational');
  const charge = Math.round((50 + 20 * weightKg) * (serviceType === 'express' ? 1.5 : 1));
  const trackingId = 'SP' + Date.now() + Math.floor(1000 + Math.random() * 9000);
  const parcel = await Parcel.create({ trackingId, customerId: req.user.id, originHubId, destinationCity, weightKg, serviceType, charge });
  const customer = await Customer.findById(req.user.id);
  events.emit('parcel-booked', { trackingId, destinationCity, email: customer?.email });
  res.status(201).json(parcel);
});

router.get('/my', authGuard, authorize('customer'), async (req, res) => {
  res.json(await Parcel.find({ customerId: req.user.id }).sort({ createdAt: -1 }).populate('originHubId', 'name city'));
});

router.patch('/:id/cancel', authGuard, async (req, res) => {
  const p = await Parcel.findById(req.params.id);
  if (!p) return fail(res, 404, 'Parcel not found');
  if (String(p.customerId) !== req.user.id) return fail(res, 403, 'Not your parcel');
  if (p.status !== 'booked') return fail(res, 400, 'Only booked parcels can be cancelled');
  p.status = 'cancelled';
  res.json(await p.save());
});

router.patch('/:id/status', authGuard, authorize('agent'), async (req, res) => {
  const p = await Parcel.findById(req.params.id);
  if (!p) return fail(res, 404, 'Parcel not found');
  const next = FLOW.indexOf(req.body?.status), now = FLOW.indexOf(p.status);
  if (now < 0 || next !== now + 1) return fail(res, 400, 'Status can only move one step forward');
  p.status = FLOW[next];
  res.json(await p.save());
});
module.exports = router;
