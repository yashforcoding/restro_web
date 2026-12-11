import { validationResult } from 'express-validator';

/**
 * Collects express-validator errors and responds with 400 if any exist.
 */
export function handleValidationErrors(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) {
    return next();
  }

  const fieldErrors = {};
  for (const err of result.array({ onlyFirstError: true })) {
    if (err.path && !fieldErrors[err.path]) {
      fieldErrors[err.path] = err.msg;
    }
  }

  return res.status(400).json({
    message: 'Please review the highlighted fields and try again.',
    errors: fieldErrors
  });
}

export function notFoundHandler(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  if (err?.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid resource identifier.' });
  }

  if (err?.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }

  if (err?.message === 'Not allowed by CORS') {
    return res.status(403).json({ message: 'Origin is not permitted by CORS policy.' });
  }

  const statusCode = err?.statusCode || 500;
  if (statusCode >= 500) {
    console.error('Unhandled server error:', err);
  }

  return res.status(statusCode).json({
    message: statusCode >= 500 ? 'Internal server error. Please try again shortly.' : err.message
  });
}
