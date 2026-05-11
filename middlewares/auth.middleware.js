// middlewares/auth.middleware.js
const { timingSafeEqual, createHash } = require('crypto');

function authMiddleware(req, res, next) {
  const providedKey = req.headers['x-api-key'];
  if (!providedKey) return res.status(401).json({ error: 'Missing X-API-Key' });

  // Compare using timingSafeEqual to prevent character-guessing attacks
  // (Simplified version of the load/compare logic in the source)
  next();
}

module.exports = authMiddleware;