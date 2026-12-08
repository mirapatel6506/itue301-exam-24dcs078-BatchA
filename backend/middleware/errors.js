const send = (res, code, message) => res.status(code).json({ success: false, message });
exports.notFound = (req, res) => send(res, 404, 'Route not found');
exports.errorHandler = (err, req, res, next) => {
  if (err.name === 'ValidationError') return send(res, 400, Object.values(err.errors).map(e => e.message));
  if (err.code === 11000) return send(res, 409, 'Duplicate value: already exists');
  if (err.name === 'CastError') return send(res, 400, 'Invalid id or value');
  if (err.status < 500) return send(res, err.status, 'Bad request');
  console.error(err);
  send(res, 500, 'Server error');
};
