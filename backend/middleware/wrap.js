export const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

export const errorHandler = (err, req, res, next) => {
  const badRequest = ['CastError', 'ValidationError', 'MulterError'].includes(err.name) || err.code === 11000;
  const status = err.status || (badRequest ? 400 : 500);
  const message = err.code === 11000 ? 'Email already registered' : err.message || 'Server error';
  if (status === 500) console.error(err);
  res.status(status).json({ message });
};
