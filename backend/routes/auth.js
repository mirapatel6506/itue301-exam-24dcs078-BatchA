const router = require('express').Router();
const bcrypt = require('bcrypt'), jwt = require('jsonwebtoken');
const { Customer } = require('../models');
const fail = (res, code, message) => res.status(code).json({ success: false, message });

router.post('/register', async (req, res) => {
  const { name, email, password, phone } = req.body || {};
const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (typeof password !== 'string' || password.length < 6) return fail(res, 400, 'Password needs 6+ characters');
  const c = await Customer.create({
  name,
  email: cleanEmail,
  phone,
  password: await bcrypt.hash(password, 10)
});
  res.status(201).json({ success: true, customer: { id: c._id, name: c.name, email: c.email, role: c.role } });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  const c = await Customer.findOne({ email: String(email).toLowerCase() }).select('+password');
  if (!c || !(await bcrypt.compare(String(password), c.password))) return fail(res, 401, 'Wrong email or password');
  const token = jwt.sign({ id: c._id, role: c.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ success: true, token, role: c.role, customer: { id: c._id, name: c.name, email: c.email } });
});
module.exports = router;
