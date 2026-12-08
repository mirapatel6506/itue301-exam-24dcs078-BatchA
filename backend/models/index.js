const { Schema, model } = require('mongoose');
const opts = { timestamps: true };
const req = type => ({ type, required: true });

const customer = new Schema({
  name: req(String),
  email: { ...req(String), unique: true, lowercase: true },
  password: { ...req(String), select: false },
  phone: String,
  role: { type: String, enum: ['customer', 'agent', 'admin'], default: 'customer' }
}, opts);

const hub = new Schema({
  name: req(String), city: req(String),
  pincode: { ...req(String), match: [/^\d{6}$/, 'Pincode must be 6 digits'] },
  isOperational: { type: Boolean, default: true }
}, opts);

const parcel = new Schema({
  trackingId: { ...req(String), unique: true },
  customerId: { ...req(Schema.Types.ObjectId), ref: 'Customer' },
  originHubId: { ...req(Schema.Types.ObjectId), ref: 'Hub' },
  destinationCity: req(String),
  weightKg: { ...req(Number), min: 0.1, max: 30 },
  serviceType: { type: String, enum: ['standard', 'express'], default: 'standard' },
  charge: { type: Number, required: true, min: 0 },
  status: { type: String, enum: ['booked', 'in-transit', 'out-for-delivery', 'delivered', 'cancelled'], default: 'booked' }
}, opts);
parcel.index({ customerId: 1, createdAt: -1 });

// third argument = exact collection name from the paper
exports.Customer = model('Customer', customer, 'Customer');
exports.Hub = model('Hub', hub, 'Hub');
exports.Parcel = model('Parcel', parcel, 'Parcel');
