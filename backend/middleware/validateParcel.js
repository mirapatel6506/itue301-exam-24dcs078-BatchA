
module.exports = (req, res, next) => {
  const { destinationCity, weightKg, serviceType } = req.body || {};
  const errors = [];

  if (typeof destinationCity !== 'string' || !destinationCity.trim()) {
    errors.push('destinationCity is required');
  }

  if (!Number.isFinite(weightKg) || weightKg <= 0) {
    errors.push('weightKg must be a positive number');
  }

  if (!['standard', 'express'].includes(serviceType)) {
    errors.push('serviceType must be standard or express');
  }

  if (errors.length) {
    return res.status(400).json({
      success: false,
      message: errors.join(', ')
    });
  }

  next();
};
